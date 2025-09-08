// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract PixelCanvas is ERC721Enumerable, Ownable {
    struct Pixel {
        address owner;
        uint256 lastPrice;
        uint32 color; // RGB packed as uint32
    }

    uint256 public constant GRID_SIZE = 50;
    uint256 public constant TOTAL_PIXELS = GRID_SIZE * GRID_SIZE;
    uint256 public roundEnd;
    uint256 public roundDuration = 48 hours;
    uint256 public rewardPool;
    address public treasury;

    mapping(uint256 => Pixel) public pixels;
    mapping(address => uint256) public playerPixelCount;
    mapping(address => uint256) public pendingRewards;
    address[] public roundPlayers;
    mapping(address => bool) public isRoundPlayer;

    event PixelPainted(uint256 indexed pixelId, address indexed owner, uint256 price, uint32 color);
    event RoundEnded(uint256 indexed roundId, address winner, uint256 reward, string canvasIpfsHash);
    event CanvasNFTMinted(address indexed to, uint256 indexed roundId, string ipfsHash);

    uint256 public roundId;
    bool public roundActive;

    constructor(address _treasury) ERC721("Sonic Canvas Pixel", "PIXEL") {
        treasury = _treasury;
        roundEnd = block.timestamp + roundDuration;
        roundActive = true;
    }

    function paintPixel(uint256 pixelId, uint32 color) external payable {
        require(roundActive, "Round not active");
        require(pixelId < TOTAL_PIXELS, "Invalid pixel");
        Pixel storage pixel = pixels[pixelId];
        uint256 minBid = pixel.lastPrice + 1 ether; // 1 $S token, adjust decimals if needed
        require(msg.value >= minBid, "Bid too low");

        // Refund previous owner
        if (pixel.owner != address(0)) {
            pendingRewards[pixel.owner] += pixel.lastPrice;
            playerPixelCount[pixel.owner] -= 1;
        }

        // Update pixel
        pixel.owner = msg.sender;
        pixel.lastPrice = msg.value;
        pixel.color = color;
        playerPixelCount[msg.sender] += 1;
        if (!isRoundPlayer[msg.sender]) {
            roundPlayers.push(msg.sender);
            isRoundPlayer[msg.sender] = true;
        }

        rewardPool += msg.value;
        emit PixelPainted(pixelId, msg.sender, msg.value, color);
    }

    function endRound(string memory canvasIpfsHash) external onlyOwner {
        require(block.timestamp >= roundEnd, "Round not ended");
        require(roundActive, "Already ended");
        roundActive = false;
        roundId++;

        // Calculate rewards
        address winner = address(0);
        uint256 maxPixels = 0;
        for (uint256 i = 0; i < roundPlayers.length; i++) {
            if (playerPixelCount[roundPlayers[i]] > maxPixels) {
                maxPixels = playerPixelCount[roundPlayers[i]];
                winner = roundPlayers[i];
            }
        }
        uint256 winnerReward = (rewardPool * 50) / 100;
        uint256 othersReward = (rewardPool * 30) / 100;
        uint256 treasuryReward = rewardPool - winnerReward - othersReward;
        pendingRewards[winner] += winnerReward;
        uint256 totalPixels = TOTAL_PIXELS;
        for (uint256 i = 0; i < roundPlayers.length; i++) {
            address player = roundPlayers[i];
            if (player != winner && playerPixelCount[player] > 0) {
                pendingRewards[player] += (othersReward * playerPixelCount[player]) / totalPixels;
            }
            // Reset for next round
            playerPixelCount[player] = 0;
            isRoundPlayer[player] = false;
        }
        payable(treasury).transfer(treasuryReward);
        emit RoundEnded(roundId, winner, winnerReward, canvasIpfsHash);
        // Reset state
        delete roundPlayers;
        rewardPool = 0;
        roundEnd = block.timestamp + roundDuration;
        roundActive = true;
    }

    function claimReward() external {
        uint256 amount = pendingRewards[msg.sender];
        require(amount > 0, "No rewards");
        pendingRewards[msg.sender] = 0;
        payable(msg.sender).transfer(amount);
    }

    // Mint full canvas NFT (admin/IPFS only)
    function mintCanvasNFT(address to, string memory ipfsHash) external onlyOwner {
        // Implementation: mint a new ERC721 NFT with the IPFS hash as metadata (not shown here)
        emit CanvasNFTMinted(to, roundId, ipfsHash);
    }

    // Utility: get pixel info
    function getPixelInfo(uint256 pixelId) external view returns (address owner, uint256 lastPrice, uint32 color) {
        Pixel storage pixel = pixels[pixelId];
        return (pixel.owner, pixel.lastPrice, pixel.color);
    }
}
