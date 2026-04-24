const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying BOIL RWA Staking Contract to Binance Smart Chain...\n");

  // BOIL Token address on BSC (BEP-20)
  const BOIL_TOKEN_ADDRESS = process.env.BOIL_TOKEN_ADDRESS || "0x24aa5F13563492472A18A73ab787717a9d6327BE";

  // Get deployer
  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 Deploying with account:", deployer.address);
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", hre.ethers.formatEther(balance), "BNB\n");

  // Deploy BOILStaking
  console.log("⏳ Deploying BOILStaking contract...");
  const BOILStaking = await hre.ethers.getContractFactory("BOILStaking");
  const staking = await BOILStaking.deploy(BOIL_TOKEN_ADDRESS);

  await staking.waitForDeployment();
  const stakingAddress = await staking.getAddress();

  console.log("\n✅ BOILStaking deployed to:", stakingAddress);
  console.log("🪙 BOIL Token (BEP-20):", BOIL_TOKEN_ADDRESS);
  console.log("🔗 Chain: Binance Smart Chain (BSC)");

  // Wait for confirmations
  console.log("\n⏳ Waiting for block confirmations...");
  const deployTx = staking.deploymentTransaction();
  if (deployTx) await deployTx.wait(5);
  console.log("✅ Contract confirmed on BSC!");

  // Get initial pool info
  console.log("\n📊 RWA Mining Yield Pools Created:");
  for (let i = 0; i < 3; i++) {
    const poolInfo = await staking.getPoolInfo(i);
    console.log(`\nPool ${i}: ${poolInfo.name}`);
    console.log(`  APY: ${Number(poolInfo.apy) / 100}%`);
    console.log(`  Lock Duration: ${Number(poolInfo.lockDuration) / 86400} days`);
    console.log(`  Minimum Stake: ${hre.ethers.formatEther(poolInfo.minimumStake)} BOIL`);
    console.log(`  Active: ${poolInfo.isActive}`);
  }

  // Verification instructions
  console.log("\n📋 BscScan Verification Command:");
  console.log(`npx hardhat verify --network bsc ${stakingAddress} "${BOIL_TOKEN_ADDRESS}"`);

  console.log("\n🎉 Deployment to BSC completed successfully!");
  
  // Save deployment info
  const fs = require('fs');
  const deploymentInfo = {
    network: hre.network.name,
    chain: "Binance Smart Chain (BSC)",
    chainId: 56,
    stakingContract: stakingAddress,
    boilToken: BOIL_TOKEN_ADDRESS,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    blockNumber: await hre.ethers.provider.getBlockNumber(),
    pools: [
      { id: 0, name: "CV. MTS Extraction Pool", apy: "22%", lock: "90 days" },
      { id: 1, name: "PT. MPS Industrial Pool", apy: "35%", lock: "180 days" },
      { id: 2, name: "Semiconductor Grade Pool", apy: "53%", lock: "365 days" }
    ]
  };

  fs.writeFileSync(
    'deployment-info.json',
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log("\n💾 Deployment info saved to deployment-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
