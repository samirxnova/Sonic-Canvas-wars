// scripts/deploy.js
const hre = require("hardhat");

async function main() {
  const PixelCanvas = await hre.ethers.getContractFactory("PixelCanvas");
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  // Set your Sonic treasury address here
  const treasury = "0xYourTreasuryAddress";
  const contract = await PixelCanvas.deploy(treasury);
  await contract.deployed();

  console.log("PixelCanvas deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
