// Hardhat deployment configuration for Sonic testnet
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const SONIC_PRIVATE_KEY = process.env.SONIC_PRIVATE_KEY;

module.exports = {
  solidity: "0.8.26",
  networks: {
    sonicTestnet: {
      url: "https://rpc.testnet.soniclabs.com",
      chainId: 14601,
      accounts: [SONIC_PRIVATE_KEY],
    },
  },
};
