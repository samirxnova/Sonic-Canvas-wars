# Sonic Canvas Wars

A fully on-chain, competitive pixel board game on the Sonic blockchain. Each pixel is a unique NFT, and players battle for control over the canvas using $S tokens. At the end of each round, rewards are distributed and the entire canvas is minted as a collectible NFT.

---

## Table of Contents
- [Game Overview](#game-overview)
- [Architecture](#architecture)
- [Smart Contracts](#smart-contracts)
- [Frontend Integration](#frontend-integration)
- [Deployment Guide](#deployment-guide)
- [IPFS Integration](#ipfs-integration)
- [Development Scripts](#development-scripts)
- [License](#license)

---

## Game Overview

- **Grid:** 50x50 (2,500 pixels). Each pixel is a unique NFT.
- **Overpainting:** Anyone can claim or overpaint a pixel by spending more $S than the last painter.
- **Rounds:** Each round lasts 48 hours.
- **Rewards:**
  - 50% to the player with the most pixels
  - 30% split among all other pixel owners (proportional)
  - 20% to the protocol treasury
- **Canvas NFT:** At the end of each round, the canvas is minted as an NFT (IPFS image). Top 10 players get special badge NFTs.

---

## Gameplay

### How to Play
- Connect your wallet to the Sonic network.
- Select a pixel on the canvas grid to paint.
- Enter your desired color and bid an amount of $S tokens (must be greater than the previous price for that pixel).
- Overpaint pixels owned by others by outbidding them.
- The more pixels you control at round end, the bigger your share of the rewards!
- At the end of each 48-hour round, rewards are distributed, the canvas is archived as an NFT, and a new round begins.

### Strategy
- Target clusters for dominance.
- Defend your territory by increasing your bids.
- Watch the leaderboard to track top players and pixel counts.

---

## Architecture

### Contracts
- `contracts/PixelCanvas.sol`: Main game contract (ERC721 for pixels, round logic, rewards, canvas NFT event)

### Frontend
- Next.js + React
- Uses `wagmi` and `viem` for wallet and contract interaction
- Pixel grid UI, wallet connect, bid/paint, reward claim, and canvas NFT minting

### Backend/Infra
- Uses IPFS for storing canvas images

---

## Smart Contracts

### PixelCanvas.sol
- ERC721Enumerable for pixel NFTs
- Overpainting mechanic (must pay more than last price)
- Tracks pixel owners, prices, and colors
- Manages rounds, reward pool, and distribution
- Emits events for frontend sync
- Canvas NFT minting event (admin/IPFS)

#### Key Functions
- `paintPixel(uint256 pixelId, uint32 color)` — Paint or overpaint a pixel
- `endRound(string canvasIpfsHash)` — Ends round, distributes rewards, emits event
- `claimReward()` — Claim pending rewards
- `mintCanvasNFT(address to, string ipfsHash)` — Mint full canvas NFT (event only, extendable)
- `getPixelInfo(uint256 pixelId)` — Get current pixel data

#### Example: Paint a Pixel (Solidity)
```solidity
// Paint pixel #101 with blue (0x0000ff)
pixelCanvas.paintPixel{value: 6 ether}(101, 0x0000ff);
```

#### Example: Read Pixel Info (TypeScript)
```typescript
const [owner, lastPrice, color] = await contract.getPixelInfo(101);
```

#### Event Reference
- `PixelPainted(uint256 pixelId, address owner, uint256 price, uint32 color)`
- `RoundEnded(uint256 roundId, address winner, uint256 reward, string canvasIpfsHash)`
- `CanvasNFTMinted(address to, uint256 roundId, string ipfsHash)`

---

## Frontend Integration

- `lib/chains.ts` — Sonic mainnet/testnet config
- `lib/wagmiConfig.ts` — Wagmi config for wallet
- `components/WalletConnectButton.tsx` — Wallet connect/disconnect
- `components/PixelCell.tsx` — Pixel UI with contract calls
- `lib/ipfs.ts` — IPFS upload helper

---

## Frontend Usage

### Wallet Connection
- Use the `WalletConnectButton` component to connect/disconnect wallets.
- Ensure the user is on Sonic mainnet/testnet.

### Painting Pixels
- Use the `PixelCell` component for each pixel.
- Pass pixelId and color props.
- The component will fetch on-chain pixel data and allow painting/overpainting.

### Claiming Rewards
- After a round ends, eligible users can call `claimReward()` from the UI.
- Display pending rewards using the contract's `pendingRewards` mapping.

### Minting Canvas NFT
- Admin can upload the canvas image to IPFS and call `mintCanvasNFT` with the returned IPFS hash.

---

## Deployment Guide

### 1. Install Dependencies
```bash
npm install
cd deploy
npm install
```

### 2. Configure Environment
Create `deploy/.env` (not committed):
```
SONIC_PRIVATE_KEY=your_sonic_testnet_private_key
```

### 3. Deploy Contract
```bash
cd deploy
npx hardhat run scripts/deploy.js --network sonicTestnet
```
- Update `scripts/deploy.js` with your treasury address
- The contract will be deployed from your private key

### 4. Update Frontend
- Set the deployed contract address in `components/PixelCell.tsx`

---

## IPFS Integration
- Uses Infura or Pinata for IPFS uploads
- Store canvas image on IPFS at round end
- Save the returned IPFS hash for NFT minting
- Set your IPFS credentials in `.env` for upload

---

## Development Scripts
- `deploy/hardhat.config.js` — Hardhat config for Sonic testnet
- `deploy/scripts/deploy.js` — Contract deployment script
- `contracts/PixelCanvas.sol` — Main contract

---

## Troubleshooting

### Common Issues
- **Wrong network:** Ensure your wallet is set to Sonic mainnet/testnet.
- **Insufficient funds:** Make sure you have enough $S tokens for bids and gas.
- **Contract not deployed:** Double-check the contract address in your frontend config.
- **IPFS upload fails:** Verify your Infura/Pinata credentials and network connection.

### Debugging
- Use Hardhat console and SonicScan explorer for contract state and events.
- Check browser console for frontend errors.

---

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

- Fork the repo
- Create your feature branch (`git checkout -b feature/your-feature`)
- Commit your changes (`git commit -am 'Add some feature'`)
- Push to the branch (`git push origin feature/your-feature`)
- Open a pull request

---

## FAQ

**Q: What is the minimum bid to paint a pixel?**
A: You must bid at least 1 $S more than the previous price for that pixel.

**Q: How do I claim my rewards?**
A: After each round, click the "Claim Rewards" button in the UI or call `claimReward()` from your wallet.

**Q: How is the canvas NFT generated?**
A: At round end, an admin uploads the canvas image to IPFS and calls `mintCanvasNFT` with the IPFS hash.

**Q: Can I add more features or change the grid size?**
A: Yes! Fork the project and propose your changes.

---

