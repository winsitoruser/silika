'use client'

import { useState, useEffect, useCallback } from 'react'
import { Mountain, TrendingUp, Users, DollarSign, Lock, Unlock, Gift, AlertTriangle, Loader2, Wallet, Clock, ChevronDown, ChevronUp } from 'lucide-react'
import { useAccount, useReadContract, useReadContracts, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther, formatEther } from 'viem'
import { bsc } from 'wagmi/chains'
import { STAKING_CONTRACT_ADDRESS, STAKING_ABI, BOIL_TOKEN_ADDRESS, ERC20_ABI } from '@/lib/web3-config'
import { ConnectButton } from '@rainbow-me/rainbowkit'

interface PoolMeta {
  id: number
  project: string
  location: string
  production: string
  color: string
  capex: string
}

const POOL_META: PoolMeta[] = [
  {
    id: 0,
    project: 'Phase 1 · Construction & Industrial Grade SiO\u2082',
    location: 'Indonesia · Year 1 Operations',
    production: '$15–$28/ton',
    color: 'primary',
    capex: '$3.14M CAPEX',
  },
  {
    id: 1,
    project: 'Phase 3 · Glass & Optical/PV Grade SiO\u2082',
    location: 'Indonesia · Year 3–5 Expansion',
    production: '$50–$220/ton',
    color: 'secondary',
    capex: '$24M CAPEX',
  },
  {
    id: 2,
    project: 'Premium · Ultra-high Purity SiO\u2082',
    location: 'Indonesia · Advanced Purification',
    production: '$5K–$17K/ton',
    color: 'accent',
    capex: 'TBA',
  },
]

function formatLockDuration(seconds: bigint): string {
  const days = Number(seconds) / 86400
  if (days >= 365) return `${Math.floor(days / 365)} Year`
  return `${days} Days`
}

function formatTokenAmount(amount: bigint): string {
  const formatted = formatEther(amount)
  const num = parseFloat(formatted)
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(2)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(2)}K`
  return num.toFixed(2)
}

// ─── Single Pool Card ────────────────────────────────────────────────
function PoolCard({ poolId, meta }: { poolId: number; meta: PoolMeta }) {
  const { address, isConnected } = useAccount()
  const [stakeAmount, setStakeAmount] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [txStatus, setTxStatus] = useState<string | null>(null)

  // Read pool info from contract
  const { data: poolInfo, refetch: refetchPool } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'getPoolInfo',
    args: [BigInt(poolId)],
    chainId: bsc.id,
  })

  // Read user BOIL balance
  const { data: userBalance } = useReadContract({
    address: BOIL_TOKEN_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId: bsc.id,
  })

  // Read user allowance
  const { data: allowance, refetch: refetchAllowance } = useReadContract({
    address: BOIL_TOKEN_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: address ? [address, STAKING_CONTRACT_ADDRESS] : undefined,
    chainId: bsc.id,
  })

  // Read user stake count
  const { data: stakeCount, refetch: refetchStakeCount } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'userStakeCount',
    args: address ? [address] : undefined,
    chainId: bsc.id,
  })

  // Read user total staked
  const { data: userTotalStaked, refetch: refetchUserStaked } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'totalUserStaked',
    args: address ? [address] : undefined,
    chainId: bsc.id,
  })

  // Write: approve
  const { writeContract: writeApprove, data: approveTxHash, isPending: isApproving } = useWriteContract()

  // Write: stake
  const { writeContract: writeStake, data: stakeTxHash, isPending: isStaking } = useWriteContract()

  // Write: claim
  const { writeContract: writeClaim, data: claimTxHash, isPending: isClaiming } = useWriteContract()

  // Write: unstake
  const { writeContract: writeUnstake, data: unstakeTxHash, isPending: isUnstaking } = useWriteContract()

  // Wait for tx receipts
  const { isLoading: isApproveTxPending, isSuccess: isApproveSuccess } = useWaitForTransactionReceipt({ hash: approveTxHash })
  const { isLoading: isStakeTxPending, isSuccess: isStakeSuccess } = useWaitForTransactionReceipt({ hash: stakeTxHash })
  const { isLoading: isClaimTxPending, isSuccess: isClaimSuccess } = useWaitForTransactionReceipt({ hash: claimTxHash })
  const { isLoading: isUnstakeTxPending, isSuccess: isUnstakeSuccess } = useWaitForTransactionReceipt({ hash: unstakeTxHash })

  // Refetch after successful txs
  useEffect(() => {
    if (isApproveSuccess) {
      refetchAllowance()
      setTxStatus('Approved! You can now stake.')
      setTimeout(() => setTxStatus(null), 3000)
    }
  }, [isApproveSuccess, refetchAllowance])

  useEffect(() => {
    if (isStakeSuccess) {
      refetchPool()
      refetchStakeCount()
      refetchUserStaked()
      refetchAllowance()
      setStakeAmount('')
      setTxStatus('Staked successfully!')
      setTimeout(() => setTxStatus(null), 3000)
    }
  }, [isStakeSuccess, refetchPool, refetchStakeCount, refetchUserStaked, refetchAllowance])

  useEffect(() => {
    if (isClaimSuccess) {
      refetchPool()
      refetchUserStaked()
      setTxStatus('Rewards claimed!')
      setTimeout(() => setTxStatus(null), 3000)
    }
  }, [isClaimSuccess, refetchPool, refetchUserStaked])

  useEffect(() => {
    if (isUnstakeSuccess) {
      refetchPool()
      refetchStakeCount()
      refetchUserStaked()
      setTxStatus('Unstaked successfully!')
      setTimeout(() => setTxStatus(null), 3000)
    }
  }, [isUnstakeSuccess, refetchPool, refetchStakeCount, refetchUserStaked])

  // Parsed pool data
  const poolName = poolInfo ? (poolInfo as any)[0] as string : meta.project.split('·')[0].trim()
  const poolApy = poolInfo ? Number((poolInfo as any)[1]) / 100 : 0
  const poolLockDuration = poolInfo ? (poolInfo as any)[2] as bigint : BigInt(0)
  const poolTotalStaked = poolInfo ? (poolInfo as any)[3] as bigint : BigInt(0)
  const poolMinStake = poolInfo ? (poolInfo as any)[4] as bigint : BigInt(0)
  const poolIsActive = poolInfo ? (poolInfo as any)[5] as boolean : false

  const needsApproval = stakeAmount && allowance !== undefined
    ? (allowance as bigint) < parseEther(stakeAmount || '0')
    : true

  const isProcessing = isApproving || isStaking || isClaiming || isUnstaking ||
    isApproveTxPending || isStakeTxPending || isClaimTxPending || isUnstakeTxPending

  // Handle approve
  const handleApprove = () => {
    if (!stakeAmount) return
    writeApprove({
      address: BOIL_TOKEN_ADDRESS,
      abi: ERC20_ABI,
      functionName: 'approve',
      args: [STAKING_CONTRACT_ADDRESS, parseEther(stakeAmount)],
      chainId: bsc.id,
    })
  }

  // Handle stake
  const handleStake = () => {
    if (!stakeAmount) return
    writeStake({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'stake',
      args: [BigInt(poolId), parseEther(stakeAmount)],
      chainId: bsc.id,
    })
  }

  // Handle claim (last stake)
  const handleClaim = () => {
    if (!stakeCount || Number(stakeCount) === 0) return
    writeClaim({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'claimReward',
      args: [BigInt(Number(stakeCount) - 1)],
      chainId: bsc.id,
    })
  }

  // Handle unstake (last stake)
  const handleUnstake = () => {
    if (!stakeCount || Number(stakeCount) === 0) return
    writeUnstake({
      address: STAKING_CONTRACT_ADDRESS,
      abi: STAKING_ABI,
      functionName: 'unstake',
      args: [BigInt(Number(stakeCount) - 1)],
      chainId: bsc.id,
    })
  }

  const colorMap: Record<string, string> = {
    primary: 'bg-boil-primary/20',
    secondary: 'bg-boil-secondary/20',
    accent: 'bg-boil-accent/20',
  }
  const textColorMap: Record<string, string> = {
    primary: 'text-boil-primary',
    secondary: 'text-boil-secondary',
    accent: 'text-boil-accent',
  }

  return (
    <div className="pool-card group">
      {/* Pool Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold mb-2">{poolName}</h3>
          <p className="text-sm text-gray-400">{meta.project}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${poolIsActive ? 'bg-boil-success/20 text-boil-success' : 'bg-gray-600/20 text-gray-400'}`}>
              {poolIsActive ? 'Active' : 'Inactive'}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-boil-accent/20 text-boil-accent">
              BSC / BEP-20
            </span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorMap[meta.color] || 'bg-boil-primary/20'}`}>
          <Mountain className={textColorMap[meta.color] || 'text-boil-primary'} size={24} />
        </div>
      </div>

      {/* APY Display */}
      <div className="bg-gradient-to-r from-boil-primary to-boil-secondary rounded-lg p-6 mb-6 text-center">
        <div className="text-sm text-white/80 mb-1">Current APY</div>
        <div className="text-4xl font-bold text-white">{poolApy}%</div>
        <div className="flex items-center justify-center gap-4 mt-2 text-sm text-white/70">
          <span className="flex items-center gap-1">
            <Clock size={14} />
            Lock: {formatLockDuration(poolLockDuration)}
          </span>
        </div>
      </div>

      {/* Pool Stats */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between py-3 border-b border-boil-border">
          <div className="flex items-center">
            <DollarSign size={18} className="text-boil-success mr-2" />
            <span className="text-gray-400">TVL</span>
          </div>
          <span className="font-semibold">{formatTokenAmount(poolTotalStaked)} SILIKA</span>
        </div>
        <div className="flex items-center justify-between py-3 border-b border-boil-border">
          <div className="flex items-center">
            <Mountain size={18} className="text-boil-primary mr-2" />
            <span className="text-gray-400">SiO&#8322; Output</span>
          </div>
          <span className="font-semibold">{meta.production}</span>
        </div>
        <div className="flex items-center justify-between py-3 border-b border-boil-border">
          <div className="flex items-center">
            <Lock size={18} className="text-boil-secondary mr-2" />
            <span className="text-gray-400">Min. Stake</span>
          </div>
          <span className="font-semibold">{formatTokenAmount(poolMinStake)} SILIKA</span>
        </div>
        {isConnected && userTotalStaked && (
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center">
              <Wallet size={18} className="text-boil-accent mr-2" />
              <span className="text-gray-400">Your Staked</span>
            </div>
            <span className="font-semibold gradient-text">{formatTokenAmount(userTotalStaked as bigint)} SILIKA</span>
          </div>
        )}
      </div>

      {/* TX Status */}
      {txStatus && (
        <div className="mb-4 p-3 rounded-lg bg-boil-success/10 border border-boil-success/30 text-boil-success text-sm text-center">
          {txStatus}
        </div>
      )}

      {/* Staking UI */}
      {!isConnected ? (
        <div className="space-y-3">
          <ConnectButton.Custom>
            {({ openConnectModal }) => (
              <button
                onClick={openConnectModal}
                className="w-full bg-gradient-to-r from-boil-primary to-boil-secondary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Wallet size={18} />
                Connect Wallet to Stake
              </button>
            )}
          </ConnectButton.Custom>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Stake Input */}
          <div className="relative">
            <input
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              placeholder={`Min: ${formatTokenAmount(poolMinStake)}`}
              className="w-full bg-boil-darker border border-boil-border rounded-lg px-4 py-3 text-lg focus:outline-none focus:border-boil-primary pr-20"
              disabled={isProcessing || !poolIsActive}
            />
            <button
              onClick={() => userBalance && setStakeAmount(formatEther(userBalance as bigint))}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs bg-boil-primary/20 text-boil-primary px-2 py-1 rounded hover:bg-boil-primary/30"
            >
              MAX
            </button>
          </div>

          {userBalance && (
            <div className="text-xs text-gray-500 text-right">
              Balance: {formatTokenAmount(userBalance as bigint)} SILIKA
            </div>
          )}

          {/* Approve / Stake Button */}
          {needsApproval && stakeAmount ? (
            <button
              onClick={handleApprove}
              disabled={isProcessing || !stakeAmount || !poolIsActive}
              className="w-full bg-gradient-to-r from-boil-accent to-boil-secondary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isApproving || isApproveTxPending ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Approving...
                </>
              ) : (
                <>
                  <Lock size={18} />
                  Approve SILIKA
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleStake}
              disabled={isProcessing || !stakeAmount || !poolIsActive}
              className="w-full bg-gradient-to-r from-boil-primary to-boil-secondary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isStaking || isStakeTxPending ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Staking...
                </>
              ) : (
                <>
                  <Lock size={18} />
                  Stake SILIKA
                </>
              )}
            </button>
          )}

          {/* Expand: Claim & Unstake */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full text-sm text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-1 py-1"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {expanded ? 'Hide' : 'Manage Staking'}
          </button>

          {expanded && (
            <div className="space-y-2 pt-2 border-t border-boil-border">
              {/* Claim Rewards */}
              <button
                onClick={handleClaim}
                disabled={isProcessing || !stakeCount || Number(stakeCount) === 0}
                className="w-full bg-boil-success/20 text-boil-success border border-boil-success/30 py-2.5 rounded-lg font-semibold hover:bg-boil-success/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isClaiming || isClaimTxPending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Claiming...
                  </>
                ) : (
                  <>
                    <Gift size={16} />
                    Claim Rewards
                  </>
                )}
              </button>

              {/* Unstake */}
              <button
                onClick={handleUnstake}
                disabled={isProcessing || !stakeCount || Number(stakeCount) === 0}
                className="w-full bg-boil-card border border-boil-border py-2.5 rounded-lg font-semibold hover:border-boil-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isUnstaking || isUnstakeTxPending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Unstaking...
                  </>
                ) : (
                  <>
                    <Unlock size={16} />
                    Unstake (After Lock)
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-1">
                <AlertTriangle size={12} />
                Early unstake forfeits rewards. Use emergency unstake if needed.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Global Stats Bar ────────────────────────────────────────────────
function GlobalStats() {
  const { data: totalStaked } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'totalStakedGlobal',
    chainId: bsc.id,
  })

  const { data: totalRewards } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'totalRewardsDistributed',
    chainId: bsc.id,
  })

  const { data: rewardPool } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS,
    abi: STAKING_ABI,
    functionName: 'rewardPoolBalance',
    chainId: bsc.id,
  })

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mb-12">
      <div className="stat-card text-center">
        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Chain</div>
        <div className="text-lg font-bold text-boil-primary">BSC (BEP-20)</div>
      </div>
      <div className="stat-card text-center">
        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Total Staked</div>
        <div className="text-lg font-bold gradient-text">
          {totalStaked ? formatTokenAmount(totalStaked as bigint) : '0'} SILIKA
        </div>
      </div>
      <div className="stat-card text-center">
        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Rewards Distributed</div>
        <div className="text-lg font-bold text-boil-success">
          {totalRewards ? formatTokenAmount(totalRewards as bigint) : '0'} SILIKA
        </div>
      </div>
      <div className="stat-card text-center">
        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Reward Pool</div>
        <div className="text-lg font-bold text-boil-secondary">
          {rewardPool ? formatTokenAmount(rewardPool as bigint) : '0'} SILIKA
        </div>
      </div>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────
export default function EnergyYieldPools() {
  return (
    <section id="pools" className="py-20 bg-boil-darker/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-audiowide mb-4">
            <span className="gradient-text">RWA Mining Yield Pools</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real mining sites, real production revenue, real yield — powered by Binance Smart Chain
          </p>
        </div>

        <GlobalStats />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {POOL_META.map((meta) => (
            <PoolCard key={meta.id} poolId={meta.id} meta={meta} />
          ))}
        </div>

        {/* Info Banner */}
        <div className="max-w-4xl mx-auto mt-12 p-6 rounded-xl bg-boil-card border border-boil-border">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-boil-primary/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="text-boil-primary" size={20} />
            </div>
            <div>
              <h4 className="font-bold mb-2">How RWA Pools Work</h4>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>1. Connect your wallet (MetaMask, Trust Wallet, etc.) to BSC network</li>
                <li>2. Approve SILIKA tokens for the staking contract</li>
                <li>3. Choose a pool and stake your tokens (each pool has a minimum)</li>
                <li>4. Earn yield from real silica sand production revenue</li>
                <li>5. Claim rewards anytime, or unstake after the lock period ends</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
