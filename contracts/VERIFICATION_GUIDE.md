# 📋 Contract Verification Guide

## Complete guide to verify BOIL Staking contract on BaseScan

---

## 🎯 Prerequisites

- Deployed contract address
- BaseScan API key
- Contract source code
- Constructor arguments

---

## ✅ Method 1: Automatic Verification (Hardhat)

### Step 1: Get BaseScan API Key

1. Go to https://basescan.org
2. Sign up/Login
3. Go to API Keys section
4. Create new API key
5. Copy the key

### Step 2: Add to .env

```env
BASESCAN_API_KEY=your_api_key_here
```

### Step 3: Run Verification

```bash
npx hardhat verify --network base <CONTRACT_ADDRESS> "0x24aa5F13563492472A18A73ab787717a9d6327BE"
```

**Example:**
```bash
npx hardhat verify --network base 0x1234567890123456789012345678901234567890 "0x24aa5F13563492472A18A73ab787717a9d6327BE"
```

### Expected Output

```
Nothing to compile
Successfully submitted source code for contract
contracts/BOILStaking.sol:BOILStaking at 0x...
for verification on the block explorer. Waiting for verification result...

Successfully verified contract BOILStaking on BaseScan.
https://basescan.org/address/0x...#code
```

---

## ✅ Method 2: Manual Verification (BaseScan)

### Step 1: Go to BaseScan

Visit: https://basescan.org/address/<YOUR_CONTRACT_ADDRESS>

### Step 2: Click "Verify and Publish"

### Step 3: Fill in Details

**Compiler Type:**
```
Solidity (Single file)
```

**Compiler Version:**
```
v0.8.20+commit.a1b79de6
```

**Open Source License Type:**
```
MIT License (MIT)
```

**Optimization:**
```
Yes
Runs: 200
```

### Step 4: Enter Contract Code

Copy entire flattened contract code (see below for flattening)

### Step 5: Constructor Arguments (ABI-encoded)

```
0x00000000000000000000000024aa5f13563492472a18a73ab787717a9d6327be
```

This is the ABI-encoded address: `0x24aa5F13563492472A18A73ab787717a9d6327BE`

### Step 6: Submit & Verify

Click "Verify and Publish"

---

## 🔧 Flatten Contract (for Manual Verification)

### Using Hardhat

```bash
npx hardhat flatten contracts/BOILStaking.sol > BOILStaking_flat.sol
```

### Clean up flattened file

Remove duplicate SPDX licenses (keep only first one):
```solidity
// SPDX-License-Identifier: MIT
```

---

## 📊 Verification Checklist

Before submitting:

- ✅ Correct compiler version (0.8.20)
- ✅ Optimization enabled (200 runs)
- ✅ License type selected (MIT)
- ✅ Constructor arguments correct
- ✅ All imports included
- ✅ No syntax errors

---

## 🐛 Troubleshooting

### Error: "Bytecode mismatch"

**Cause:** Compiler settings don't match

**Solution:**
1. Double check compiler version
2. Verify optimization settings
3. Ensure constructor arguments are correct

### Error: "Could not find SPDX license"

**Cause:** Multiple or missing SPDX identifiers

**Solution:**
1. Keep only ONE SPDX identifier at top
2. Remove duplicates from imported contracts

### Error: "Constructor arguments invalid"

**Cause:** Wrong ABI encoding

**Solution:**
1. Use: `0x00000000000000000000000024aa5f13563492472a18a73ab787717a9d6327be`
2. This is lowercase address padded to 32 bytes

---

## 🎓 Get Constructor Arguments ABI

### Using Ethers.js

```javascript
const ethers = require('ethers');

// Address to encode
const address = "0x24aa5F13563492472A18A73ab787717a9d6327BE";

// ABI encode
const encoded = ethers.utils.defaultAbiCoder.encode(
  ['address'],
  [address]
);

console.log(encoded);
// Output: 0x00000000000000000000000024aa5f13563492472a18a73ab787717a9d6327be
```

### Using Online Tool

1. Go to: https://abi.hashex.org
2. Select "address" type
3. Enter: `0x24aa5F13563492472A18A73ab787717a9d6327BE`
4. Copy encoded result

---

## ✅ Verification Success

After successful verification, your contract page will show:

1. ✅ Green checkmark next to contract address
2. ✅ "Contract Source Code Verified" label
3. ✅ Code tab with full source
4. ✅ Read Contract tab
5. ✅ Write Contract tab (connect wallet to interact)

---

## 🔍 Verify Verification

Check these on BaseScan:

```
✅ Contract tab shows source code
✅ Read Contract shows all view functions
✅ Write Contract shows all state-changing functions
✅ Events tab shows contract events
✅ Contract ABI is available
✅ Compiler settings match deployment
```

---

## 📱 Using Verified Contract

### Read Functions (No wallet needed)

- `pools(uint256)` - View pool info
- `stakes(address, uint256)` - View stake info
- `calculateReward(address, uint256)` - Calculate rewards
- `getUserStake(address, uint256)` - Get user stake details
- `getPoolInfo(uint256)` - Get pool details
- `totalStakedGlobal()` - Global staking stats

### Write Functions (Wallet connection required)

- `stake(uint256, uint256)` - Stake tokens
- `claimReward(uint256)` - Claim rewards
- `unstake(uint256)` - Unstake tokens
- `emergencyUnstake(uint256)` - Emergency withdraw

---

## 🎉 Post-Verification

### 1. Test Contract Functions

Use BaseScan's "Read/Write Contract" tabs to test

### 2. Share Contract

Share verified contract link:
```
https://basescan.org/address/<CONTRACT_ADDRESS>#code
```

### 3. Add to Documentation

Update your docs with verified contract address

### 4. Announce

Tweet/announce verified contract to community

---

## 📞 Support

If verification fails:

1. Double-check all parameters
2. Try flattening contract
3. Use Hardhat automatic verification
4. Contact BaseScan support
5. Check Hardhat/BaseScan docs

---

## 🔗 Useful Links

- **BaseScan:** https://basescan.org
- **BaseScan API:** https://docs.basescan.org
- **Hardhat Verify:** https://hardhat.org/plugins/nomiclabs-hardhat-etherscan
- **ABI Encoder:** https://abi.hashex.org

---

**Contract:** BOILStaking
**Network:** Base L2 (8453)
**BOIL Token:** 0x24aa5F13563492472A18A73ab787717a9d6327BE

Good luck with verification! 🚀
