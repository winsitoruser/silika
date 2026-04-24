# 🔥 BOIL Staking Smart Contracts

Professional staking smart contracts for BOIL Energy Token on Base L2.

## 📋 Contract Information

- **Network:** Base L2 (Chain ID: 8453)
- **BOIL Token:** `0x24aa5F13563492472A18A73ab787717a9d6327BE`
- **Solidity Version:** 0.8.20
- **License:** MIT

## 🎯 Features

### Security Features
✅ **ReentrancyGuard** - Protection against reentrancy attacks  
✅ **Pausable** - Emergency pause functionality  
✅ **Ownable** - Access control for admin functions  
✅ **SafeERC20** - Safe token transfer operations  
✅ **Input Validation** - Comprehensive parameter checks  
✅ **No Overflow** - Solidity 0.8.x built-in protection  

### Staking Features
✅ **Multiple Pools** - Different APY and lock periods  
✅ **Flexible Staking** - Stake any amount above minimum  
✅ **Reward Calculation** - Real-time reward calculation  
✅ **Claim Rewards** - Claim rewards anytime  
✅ **Auto-Compound** - Optional reward compounding  
✅ **Emergency Unstake** - Unstake before lock period (no rewards)  

### Admin Features
✅ **Pool Management** - Create and update pools  
✅ **Reward Pool Funding** - Add rewards to distribution pool  
✅ **Emergency Controls** - Pause/unpause functionality  
✅ **Parameter Updates** - Update APY and pool status  

## 🏊 Default Pools

### Pool 0: Sumatra Oil & Gas Pool
- **APY:** 58%
- **Lock Period:** 180 days
- **Min Stake:** 1,000 BOIL

### Pool 1: Riau Energy Pool
- **APY:** 62%
- **Lock Period:** 180 days
- **Min Stake:** 1,000 BOIL

### Pool 2: PNG Gas Reserve Pool
- **APY:** 75%
- **Lock Period:** 365 days
- **Min Stake:** 1,000 BOIL

## 🚀 Installation

```bash
# Clone repository
cd contracts

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your keys
nano .env
```

## ⚙️ Configuration

Edit `.env` file:

```env
PRIVATE_KEY=your_private_key_here
BASESCAN_API_KEY=your_basescan_api_key_here
```

## 📦 Compilation

```bash
# Compile contracts
npm run compile

# or
npx hardhat compile
```

## 🧪 Testing

```bash
# Run tests
npm test

# or
npx hardhat test
```

## 🌐 Deployment

### Deploy to Base Mainnet

```bash
npm run deploy:base
```

### Deploy to Base Sepolia Testnet

```bash
npm run deploy:testnet
```

### Manual Deployment

```bash
npx hardhat run scripts/deploy.js --network base
```

## ✅ Contract Verification

### Automatic Verification

After deployment, verify with:

```bash
npx hardhat verify --network base <CONTRACT_ADDRESS> "0x24aa5F13563492472A18A73ab787717a9d6327BE"
```

### Manual Verification on BaseScan

1. Go to [BaseScan](https://basescan.org)
2. Find your contract
3. Click "Verify and Publish"
4. Select:
   - Compiler: v0.8.20
   - Optimization: Yes (200 runs)
   - License: MIT
5. Paste contract code
6. Constructor Arguments: `0x24aa5F13563492472A18A73ab787717a9d6327BE`

## 📖 Contract Functions

### User Functions

#### `stake(uint256 poolId, uint256 amount)`
Stake BOIL tokens in a specific pool.

**Parameters:**
- `poolId`: Pool ID (0, 1, or 2)
- `amount`: Amount to stake (must be >= minimum)

**Requirements:**
- Pool must be active
- Amount >= minimum stake
- User must approve contract first

#### `claimReward(uint256 stakeId)`
Claim accumulated rewards for a stake.

**Parameters:**
- `stakeId`: Stake ID to claim from

**Returns:**
- Transfers rewards to user

#### `unstake(uint256 stakeId)`
Unstake tokens and claim rewards.

**Parameters:**
- `stakeId`: Stake ID to unstake

**Requirements:**
- Lock period must have ended
- Returns: staked amount + rewards

#### `emergencyUnstake(uint256 stakeId)`
Emergency unstake without rewards.

**Parameters:**
- `stakeId`: Stake ID

**Returns:**
- Only staked amount (no rewards)

### View Functions

#### `calculateReward(address user, uint256 stakeId)`
Calculate pending rewards.

**Returns:**
- Pending reward amount

#### `getUserStake(address user, uint256 stakeId)`
Get stake information.

**Returns:**
- amount, poolId, startTime, lockEndTime, pendingReward, isActive

#### `getPoolInfo(uint256 poolId)`
Get pool information.

**Returns:**
- name, apy, lockDuration, totalStaked, minimumStake, isActive

### Admin Functions

#### `createPool(string name, uint256 apy, uint256 lockDuration, uint256 minimumStake)`
Create new staking pool (Owner only).

#### `updatePool(uint256 poolId, uint256 newApy, bool isActive)`
Update pool parameters (Owner only).

#### `fundRewardPool(uint256 amount)`
Add rewards to distribution pool (Owner only).

#### `pause()` / `unpause()`
Emergency pause/unpause (Owner only).

## 🔐 Security Best Practices

### Before Deployment

1. ✅ Run full test suite
2. ✅ Audit contract code
3. ✅ Test on testnet first
4. ✅ Verify all parameters
5. ✅ Check gas costs

### After Deployment

1. ✅ Verify contract on BaseScan
2. ✅ Fund reward pool
3. ✅ Test small stake first
4. ✅ Monitor contract activity
5. ✅ Keep emergency controls ready

### Security Checklist

- ✅ ReentrancyGuard on all state-changing functions
- ✅ Pausable for emergency stops
- ✅ SafeERC20 for all token operations
- ✅ Input validation on all parameters
- ✅ Access control with Ownable
- ✅ No integer overflow (Solidity 0.8.x)
- ✅ Tested emergency functions
- ✅ Time-locked admin operations

## 🎓 Usage Examples

### For Users

#### 1. Approve Contract
```javascript
const boilToken = await ethers.getContractAt("IERC20", BOIL_ADDRESS);
await boilToken.approve(stakingContract.address, amount);
```

#### 2. Stake Tokens
```javascript
const poolId = 0; // Sumatra Pool
const amount = ethers.utils.parseEther("1000"); // 1000 BOIL
await stakingContract.stake(poolId, amount);
```

#### 3. Check Rewards
```javascript
const reward = await stakingContract.calculateReward(userAddress, stakeId);
console.log("Pending reward:", ethers.utils.formatEther(reward));
```

#### 4. Claim Rewards
```javascript
await stakingContract.claimReward(stakeId);
```

#### 5. Unstake
```javascript
await stakingContract.unstake(stakeId);
```

### For Admin

#### Fund Reward Pool
```javascript
const rewardAmount = ethers.utils.parseEther("1000000"); // 1M BOIL
await boilToken.approve(stakingContract.address, rewardAmount);
await stakingContract.fundRewardPool(rewardAmount);
```

#### Create New Pool
```javascript
await stakingContract.createPool(
  "New Energy Pool",
  8000, // 80% APY
  90 * 24 * 60 * 60, // 90 days
  ethers.utils.parseEther("500") // 500 BOIL minimum
);
```

## 📊 Contract Events

```solidity
event PoolCreated(uint256 indexed poolId, string name, uint256 apy, uint256 lockDuration);
event PoolUpdated(uint256 indexed poolId, uint256 newApy, bool isActive);
event Staked(address indexed user, uint256 indexed stakeId, uint256 poolId, uint256 amount);
event Unstaked(address indexed user, uint256 indexed stakeId, uint256 amount, uint256 reward);
event RewardClaimed(address indexed user, uint256 indexed stakeId, uint256 reward);
event RewardPoolFunded(uint256 amount);
event EmergencyWithdraw(address indexed user, uint256 indexed stakeId, uint256 amount);
```

## 🔗 Links

- **BaseScan:** https://basescan.org
- **Base L2 Docs:** https://docs.base.org
- **OpenZeppelin:** https://docs.openzeppelin.com/contracts/
- **Hardhat:** https://hardhat.org/docs

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Check documentation
- Review contract comments

## ⚠️ Disclaimer

This smart contract is provided as-is. Always conduct thorough testing and auditing before deploying to mainnet. Users should understand the risks of smart contract interactions.

## 📄 License

MIT License - see LICENSE file for details

---

**Built with ❤️ for BOIL Energy on Base L2** 🔥
