# 🚀 Deployment Guide - BOIL Staking Contract

Complete step-by-step guide to deploy BOIL Staking to Base L2

---

## 📋 Pre-Deployment Checklist

### Required Items

- ✅ Base L2 RPC access
- ✅ Wallet with ETH on Base L2 (for gas)
- ✅ BOIL token deployed (0x24aa5F13563492472A18A73ab787717a9d6327BE)
- ✅ Private key for deployment
- ✅ BaseScan API key for verification
- ✅ Node.js v16+ installed
- ✅ Git installed

### Estimated Costs

- **Deployment Gas:** ~0.01-0.02 ETH on Base L2
- **Verification:** Free
- **Total:** ~$20-40 USD (at current ETH prices)

---

## 🔧 Step 1: Setup Environment

### Clone & Install

```bash
# Navigate to contracts directory
cd /Users/winnerharry/Documents/BOIL/boe/contracts

# Install dependencies
npm install

# or
yarn install
```

### Configure Environment

```bash
# Copy example env
cp .env.example .env

# Edit .env file
nano .env
```

Add your credentials:
```env
PRIVATE_KEY=your_wallet_private_key_here
BASESCAN_API_KEY=your_basescan_api_key_here
```

**⚠️ Security Warning:**
- NEVER commit .env file to git
- NEVER share your private key
- Use a fresh wallet for deployment if possible

---

## 🧪 Step 2: Test Locally (Optional but Recommended)

### Run Tests

```bash
# Compile contracts
npx hardhat compile

# Run tests (if available)
npx hardhat test

# Run local node
npx hardhat node
```

### Check Compilation

Expected output:
```
Compiled 1 Solidity file successfully
```

---

## 💰 Step 3: Get ETH on Base L2

### Option 1: Bridge from Ethereum

1. Go to https://bridge.base.org
2. Connect wallet
3. Bridge ETH from Ethereum to Base
4. Wait for confirmation (~10 mins)

### Option 2: Buy on Exchange

1. Use exchange that supports Base (Coinbase, etc.)
2. Withdraw to Base network
3. Ensure you have ~0.02 ETH

### Check Balance

```bash
# Using cast (foundry)
cast balance YOUR_ADDRESS --rpc-url https://mainnet.base.org
```

---

## 🚀 Step 4: Deploy to Base Mainnet

### Deploy Contract

```bash
npm run deploy:base
```

Or manually:
```bash
npx hardhat run scripts/deploy.js --network base
```

### Expected Output

```
🚀 Deploying BOIL Staking Contract to Base L2...

📝 Deploying with account: 0x...
💰 Account balance: ...

⏳ Deploying BOILStaking contract...

✅ BOILStaking deployed to: 0x...
🪙 BOIL Token: 0x24aa5F13563492472A18A73ab787717a9d6327BE

⏳ Waiting for block confirmations...
✅ Contract confirmed!

📊 Initial Pools Created:

Pool 0: Sumatra Oil & Gas Pool
  APY: 58%
  Lock Duration: 180 days
  Minimum Stake: 1000 BOIL
  Active: true

Pool 1: Riau Energy Pool
  APY: 62%
  Lock Duration: 180 days
  Minimum Stake: 1000 BOIL
  Active: true

Pool 2: PNG Gas Reserve Pool
  APY: 75%
  Lock Duration: 365 days
  Minimum Stake: 1000 BOIL
  Active: true

📋 Verification Command:
npx hardhat verify --network base 0x... "0x24aa5F13563492472A18A73ab787717a9d6327BE"

🎉 Deployment completed successfully!
💾 Deployment info saved to deployment-info.json
```

### Save Contract Address

**IMPORTANT:** Save the deployed contract address immediately!

```
STAKING_CONTRACT: 0x...
```

---

## ✅ Step 5: Verify Contract

### Automatic Verification

```bash
npx hardhat verify --network base <STAKING_CONTRACT_ADDRESS> "0x24aa5F13563492472A18A73ab787717a9d6327BE"
```

Replace `<STAKING_CONTRACT_ADDRESS>` with your deployed address.

### Expected Output

```
Successfully verified contract BOILStaking on BaseScan.
https://basescan.org/address/0x...#code
```

### Manual Verification (if automatic fails)

See [VERIFICATION_GUIDE.md](./VERIFICATION_GUIDE.md)

---

## 💰 Step 6: Fund Reward Pool

### Calculate Rewards Needed

For 1 year of rewards at maximum capacity:
```
Pool 0 (58% APY): Need for expected stakers
Pool 1 (62% APY): Need for expected stakers  
Pool 2 (75% APY): Need for expected stakers

Recommended: Start with 1-5M BOIL tokens
```

### Fund the Pool

```javascript
// Using Hardhat console
npx hardhat console --network base

// Get contracts
const BOIL = await ethers.getContractAt("IERC20", "0x24aa5F13563492472A18A73ab787717a9d6327BE");
const Staking = await ethers.getContractAt("BOILStaking", "STAKING_CONTRACT_ADDRESS");

// Approve
const amount = ethers.utils.parseEther("1000000"); // 1M BOIL
await BOIL.approve(Staking.address, amount);

// Fund
await Staking.fundRewardPool(amount);
```

---

## 🧪 Step 7: Test Deployment

### Via BaseScan (Easiest)

1. Go to your contract on BaseScan
2. Click "Contract" → "Read Contract"
3. Test view functions:
   - `getPoolInfo(0)` - Should show Pool 0 details
   - `poolCount()` - Should show 3
   - `rewardPoolBalance()` - Should show funded amount

### Via Hardhat Console

```bash
npx hardhat console --network base
```

```javascript
const Staking = await ethers.getContractAt("BOILStaking", "STAKING_CONTRACT_ADDRESS");

// Check pools
const pool0 = await Staking.getPoolInfo(0);
console.log("Pool 0:", pool0);

// Check reward balance
const rewards = await Staking.rewardPoolBalance();
console.log("Reward Pool:", ethers.utils.formatEther(rewards));
```

---

## 📊 Step 8: Update Frontend

### Update Contract Address

In your frontend code:

```typescript
// Update BOILScan or staking component
const STAKING_CONTRACT = "YOUR_DEPLOYED_ADDRESS";
```

### Update Documentation

1. README.md
2. User guides
3. Smart contract docs
4. API documentation

---

## 🔐 Step 9: Security Checklist

After deployment:

- ✅ Contract verified on BaseScan
- ✅ Source code matches deployment
- ✅ Constructor args correct
- ✅ Ownership transferred to multisig (if applicable)
- ✅ Reward pool funded
- ✅ Test stake/unstake works
- ✅ Emergency pause tested
- ✅ Access controls verified
- ✅ No admin backdoors
- ✅ Audit completed (recommended)

---

## 📱 Step 10: Launch Checklist

### Before Public Launch

- ✅ Deploy to mainnet ✓
- ✅ Verify contract ✓
- ✅ Fund reward pool ✓
- ✅ Test all functions
- ✅ Update frontend
- ✅ Prepare documentation
- ✅ Set up monitoring
- ✅ Prepare announcement

### Monitoring Setup

1. Watch contract on BaseScan
2. Set up event listeners
3. Monitor reward pool balance
4. Track total staked
5. Alert on unusual activity

### Communication

1. Announce deployment
2. Share contract address
3. Provide staking guide
4. Answer community questions
5. Monitor feedback

---

## 🐛 Troubleshooting

### Deployment Fails

**Error: Insufficient funds**
- Add more ETH to deployment wallet
- Check Base L2 network is selected

**Error: Nonce too high/low**
```bash
npx hardhat clean
npx hardhat compile
# Try deployment again
```

**Error: Contract creation failed**
- Check BOIL token address is correct
- Verify you're on Base mainnet (chain ID 8453)
- Check gas settings

### Verification Fails

See [VERIFICATION_GUIDE.md](./VERIFICATION_GUIDE.md) for detailed troubleshooting

---

## 📞 Post-Deployment Support

### Documentation

- Contract address on BaseScan
- User staking guide
- Admin operations guide
- Security audit report
- FAQ document

### Monitoring Tools

- **BaseScan:** https://basescan.org/address/YOUR_CONTRACT
- **Tenderly:** https://dashboard.tenderly.co
- **Defender:** https://defender.openzeppelin.com

---

## 🎉 Success!

Your BOIL Staking contract is now live on Base L2!

**Next Steps:**

1. ✅ Share contract address with team
2. ✅ Update all documentation
3. ✅ Integrate with frontend
4. ✅ Announce to community
5. ✅ Monitor contract activity
6. ✅ Prepare customer support
7. ✅ Celebrate! 🎊

---

## 🔗 Important Links

- **BaseScan:** https://basescan.org
- **Base Bridge:** https://bridge.base.org
- **Base Docs:** https://docs.base.org
- **Hardhat Docs:** https://hardhat.org
- **OpenZeppelin:** https://docs.openzeppelin.com

---

**Contract Deployment Complete!** 🚀

Network: Base L2  
BOIL Token: 0x24aa5F13563492472A18A73ab787717a9d6327BE  
Staking Contract: [YOUR_DEPLOYED_ADDRESS]

Happy Staking! 🔥
