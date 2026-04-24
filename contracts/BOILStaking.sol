// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title BOILStaking
 * @notice Professional RWA staking contract for BOIL Token on Binance Smart Chain (BEP-20)
 * @dev Implements secure staking with multiple RWA mining yield pools, rewards distribution, and emergency controls
 */
contract BOILStaking is ReentrancyGuard, Pausable, Ownable {
    using SafeERC20 for IERC20;

    // BOIL Token address on BSC (BEP-20)
    IERC20 public immutable boilToken;
    
    // Staking pool structure
    struct Pool {
        string name;
        uint256 apy;                    // APY in basis points (e.g., 5800 = 58%)
        uint256 lockDuration;           // Lock duration in seconds
        uint256 totalStaked;            // Total tokens staked in this pool
        uint256 minimumStake;           // Minimum stake amount
        bool isActive;                  // Pool status
    }
    
    // User stake information
    struct Stake {
        uint256 amount;                 // Staked amount
        uint256 poolId;                 // Pool ID
        uint256 startTime;              // Stake start timestamp
        uint256 lastClaimTime;          // Last reward claim timestamp
        uint256 accumulatedRewards;     // Accumulated unclaimed rewards
        bool isActive;                  // Stake status
    }
    
    // State variables
    mapping(uint256 => Pool) public pools;
    mapping(address => mapping(uint256 => Stake)) public stakes; // user => stakeId => Stake
    mapping(address => uint256) public userStakeCount;
    mapping(address => uint256) public totalUserStaked;
    
    uint256 public poolCount;
    uint256 public totalStakedGlobal;
    uint256 public totalRewardsDistributed;
    uint256 public rewardPoolBalance;
    
    // Constants
    uint256 private constant BASIS_POINTS = 10000;
    uint256 private constant SECONDS_PER_YEAR = 365 days;
    
    // Events
    event PoolCreated(uint256 indexed poolId, string name, uint256 apy, uint256 lockDuration);
    event PoolUpdated(uint256 indexed poolId, uint256 newApy, bool isActive);
    event Staked(address indexed user, uint256 indexed stakeId, uint256 poolId, uint256 amount);
    event Unstaked(address indexed user, uint256 indexed stakeId, uint256 amount, uint256 reward);
    event RewardClaimed(address indexed user, uint256 indexed stakeId, uint256 reward);
    event RewardPoolFunded(uint256 amount);
    event EmergencyWithdraw(address indexed user, uint256 indexed stakeId, uint256 amount);
    
    /**
     * @notice Constructor
     * @param _boilToken Address of BOIL token on BSC (BEP-20)
     */
    constructor(address _boilToken) {
        require(_boilToken != address(0), "Invalid token address");
        boilToken = IERC20(_boilToken);
        
        // Initialize RWA Mining Yield Pools
        _createPool("CV. MTS Extraction Pool", 2200, 90 days, 500 * 10**18);   // 22% APY, 90 days - Phase 1 Construction Grade
        _createPool("PT. MPS Industrial Pool", 3500, 180 days, 1000 * 10**18); // 35% APY, 180 days - Phase 3 Glass/Optical Grade
        _createPool("Semiconductor Grade Pool", 5300, 365 days, 2500 * 10**18); // 53% APY, 365 days - Premium Ultra-high Purity
    }
    
    /**
     * @notice Create a new staking pool (Owner only)
     * @param name Pool name
     * @param apy Annual Percentage Yield in basis points
     * @param lockDuration Lock duration in seconds
     * @param minimumStake Minimum stake amount
     */
    function createPool(
        string memory name,
        uint256 apy,
        uint256 lockDuration,
        uint256 minimumStake
    ) external onlyOwner {
        _createPool(name, apy, lockDuration, minimumStake);
    }
    
    function _createPool(
        string memory name,
        uint256 apy,
        uint256 lockDuration,
        uint256 minimumStake
    ) private {
        require(apy > 0 && apy <= 20000, "Invalid APY"); // Max 200%
        require(lockDuration > 0, "Invalid lock duration");
        
        pools[poolCount] = Pool({
            name: name,
            apy: apy,
            lockDuration: lockDuration,
            totalStaked: 0,
            minimumStake: minimumStake,
            isActive: true
        });
        
        emit PoolCreated(poolCount, name, apy, lockDuration);
        poolCount++;
    }
    
    /**
     * @notice Update pool parameters (Owner only)
     * @param poolId Pool ID to update
     * @param newApy New APY in basis points
     * @param isActive Pool active status
     */
    function updatePool(uint256 poolId, uint256 newApy, bool isActive) external onlyOwner {
        require(poolId < poolCount, "Pool does not exist");
        require(newApy > 0 && newApy <= 20000, "Invalid APY");
        
        pools[poolId].apy = newApy;
        pools[poolId].isActive = isActive;
        
        emit PoolUpdated(poolId, newApy, isActive);
    }
    
    /**
     * @notice Stake tokens in a pool
     * @param poolId Pool ID to stake in
     * @param amount Amount to stake
     */
    function stake(uint256 poolId, uint256 amount) external nonReentrant whenNotPaused {
        require(poolId < poolCount, "Pool does not exist");
        require(pools[poolId].isActive, "Pool is not active");
        require(amount >= pools[poolId].minimumStake, "Amount below minimum");
        
        Pool storage pool = pools[poolId];
        uint256 stakeId = userStakeCount[msg.sender];
        
        // Transfer tokens from user
        boilToken.safeTransferFrom(msg.sender, address(this), amount);
        
        // Create stake
        stakes[msg.sender][stakeId] = Stake({
            amount: amount,
            poolId: poolId,
            startTime: block.timestamp,
            lastClaimTime: block.timestamp,
            accumulatedRewards: 0,
            isActive: true
        });
        
        // Update state
        pool.totalStaked += amount;
        totalStakedGlobal += amount;
        totalUserStaked[msg.sender] += amount;
        userStakeCount[msg.sender]++;
        
        emit Staked(msg.sender, stakeId, poolId, amount);
    }
    
    /**
     * @notice Calculate pending rewards for a stake
     * @param user User address
     * @param stakeId Stake ID
     * @return Pending reward amount
     */
    function calculateReward(address user, uint256 stakeId) public view returns (uint256) {
        Stake storage userStake = stakes[user][stakeId];
        if (!userStake.isActive) return 0;
        
        Pool storage pool = pools[userStake.poolId];
        uint256 stakingDuration = block.timestamp - userStake.lastClaimTime;
        
        // Reward = (amount * APY * duration) / (BASIS_POINTS * SECONDS_PER_YEAR)
        uint256 reward = (userStake.amount * pool.apy * stakingDuration) / (BASIS_POINTS * SECONDS_PER_YEAR);
        
        return reward + userStake.accumulatedRewards;
    }
    
    /**
     * @notice Claim rewards for a stake
     * @param stakeId Stake ID
     */
    function claimReward(uint256 stakeId) external nonReentrant whenNotPaused {
        require(stakeId < userStakeCount[msg.sender], "Invalid stake ID");
        
        Stake storage userStake = stakes[msg.sender][stakeId];
        require(userStake.isActive, "Stake is not active");
        
        uint256 reward = calculateReward(msg.sender, stakeId);
        require(reward > 0, "No rewards to claim");
        require(rewardPoolBalance >= reward, "Insufficient reward pool");
        
        // Update stake
        userStake.lastClaimTime = block.timestamp;
        userStake.accumulatedRewards = 0;
        
        // Update state
        rewardPoolBalance -= reward;
        totalRewardsDistributed += reward;
        
        // Transfer reward
        boilToken.safeTransfer(msg.sender, reward);
        
        emit RewardClaimed(msg.sender, stakeId, reward);
    }
    
    /**
     * @notice Unstake tokens and claim rewards
     * @param stakeId Stake ID to unstake
     */
    function unstake(uint256 stakeId) external nonReentrant whenNotPaused {
        require(stakeId < userStakeCount[msg.sender], "Invalid stake ID");
        
        Stake storage userStake = stakes[msg.sender][stakeId];
        require(userStake.isActive, "Stake is not active");
        
        Pool storage pool = pools[userStake.poolId];
        
        // Check lock period
        require(
            block.timestamp >= userStake.startTime + pool.lockDuration,
            "Stake is still locked"
        );
        
        uint256 stakedAmount = userStake.amount;
        uint256 reward = calculateReward(msg.sender, stakeId);
        
        // Check reward pool
        if (reward > rewardPoolBalance) {
            reward = rewardPoolBalance;
        }
        
        // Update stake
        userStake.isActive = false;
        userStake.accumulatedRewards = 0;
        
        // Update state
        pool.totalStaked -= stakedAmount;
        totalStakedGlobal -= stakedAmount;
        totalUserStaked[msg.sender] -= stakedAmount;
        rewardPoolBalance -= reward;
        totalRewardsDistributed += reward;
        
        // Transfer staked amount + rewards
        boilToken.safeTransfer(msg.sender, stakedAmount + reward);
        
        emit Unstaked(msg.sender, stakeId, stakedAmount, reward);
    }
    
    /**
     * @notice Emergency unstake (no rewards, before lock period ends)
     * @param stakeId Stake ID
     */
    function emergencyUnstake(uint256 stakeId) external nonReentrant {
        require(stakeId < userStakeCount[msg.sender], "Invalid stake ID");
        
        Stake storage userStake = stakes[msg.sender][stakeId];
        require(userStake.isActive, "Stake is not active");
        
        uint256 stakedAmount = userStake.amount;
        Pool storage pool = pools[userStake.poolId];
        
        // Update stake
        userStake.isActive = false;
        userStake.accumulatedRewards = 0;
        
        // Update state
        pool.totalStaked -= stakedAmount;
        totalStakedGlobal -= stakedAmount;
        totalUserStaked[msg.sender] -= stakedAmount;
        
        // Transfer only staked amount (no rewards)
        boilToken.safeTransfer(msg.sender, stakedAmount);
        
        emit EmergencyWithdraw(msg.sender, stakeId, stakedAmount);
    }
    
    /**
     * @notice Fund reward pool (Owner only)
     * @param amount Amount to add to reward pool
     */
    function fundRewardPool(uint256 amount) external onlyOwner {
        require(amount > 0, "Invalid amount");
        
        boilToken.safeTransferFrom(msg.sender, address(this), amount);
        rewardPoolBalance += amount;
        
        emit RewardPoolFunded(amount);
    }
    
    /**
     * @notice Get user stake information
     * @param user User address
     * @param stakeId Stake ID
     * @return Stake information
     */
    function getUserStake(address user, uint256 stakeId) external view returns (
        uint256 amount,
        uint256 poolId,
        uint256 startTime,
        uint256 lockEndTime,
        uint256 pendingReward,
        bool isActive
    ) {
        Stake storage userStake = stakes[user][stakeId];
        Pool storage pool = pools[userStake.poolId];
        
        return (
            userStake.amount,
            userStake.poolId,
            userStake.startTime,
            userStake.startTime + pool.lockDuration,
            calculateReward(user, stakeId),
            userStake.isActive
        );
    }
    
    /**
     * @notice Get pool information
     * @param poolId Pool ID
     * @return Pool information
     */
    function getPoolInfo(uint256 poolId) external view returns (
        string memory name,
        uint256 apy,
        uint256 lockDuration,
        uint256 totalStaked,
        uint256 minimumStake,
        bool isActive
    ) {
        require(poolId < poolCount, "Pool does not exist");
        Pool storage pool = pools[poolId];
        
        return (
            pool.name,
            pool.apy,
            pool.lockDuration,
            pool.totalStaked,
            pool.minimumStake,
            pool.isActive
        );
    }
    
    /**
     * @notice Pause staking (Owner only, emergency)
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @notice Unpause staking (Owner only)
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @notice Withdraw excess tokens (Owner only, emergency)
     * @param token Token address
     * @param amount Amount to withdraw
     */
    function emergencyWithdrawTokens(address token, uint256 amount) external onlyOwner {
        require(token != address(boilToken), "Cannot withdraw staked tokens");
        IERC20(token).safeTransfer(msg.sender, amount);
    }
}
