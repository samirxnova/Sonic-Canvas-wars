import { useAccount, useContractRead, useContractWrite, useWaitForTransaction } from 'wagmi';
import { useState } from 'react';

// Replace with your deployed contract address after deployment
const PIXEL_CANVAS_ADDRESS = '0xYourPixelCanvasAddress';

const pixelCanvasAbi = [
  {
    inputs: [
      { internalType: 'uint256', name: 'pixelId', type: 'uint256' },
    ],
    name: 'getPixelInfo',
    outputs: [
      { internalType: 'address', name: 'owner', type: 'address' },
      { internalType: 'uint256', name: 'lastPrice', type: 'uint256' },
      { internalType: 'uint32', name: 'color', type: 'uint32' },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { internalType: 'uint256', name: 'pixelId', type: 'uint256' },
      { internalType: 'uint32', name: 'color', type: 'uint32' },
    ],
    name: 'paintPixel',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
];

export function PixelCell({ pixelId, color, onPainted }: { pixelId: number; color: string; onPainted: () => void }) {
  const { address } = useAccount();
  const [newColor, setNewColor] = useState(color);
  const [bidAmount, setBidAmount] = useState('');

  // Read pixel info from chain
  const { data: pixelInfo, refetch } = useContractRead({
    address: PIXEL_CANVAS_ADDRESS,
    abi: pixelCanvasAbi,
    functionName: 'getPixelInfo',
    args: [pixelId],
    watch: true,
  });

  // Write: paint pixel
  const { write, data: txData } = useContractWrite({
    address: PIXEL_CANVAS_ADDRESS,
    abi: pixelCanvasAbi,
    functionName: 'paintPixel',
    value: bidAmount ? BigInt(bidAmount) : undefined,
    args: [pixelId, parseInt(newColor.replace('#', ''), 16)],
    enabled: !!bidAmount && !!address,
    onSuccess: () => {
      refetch();
      onPainted();
    },
  });

  useWaitForTransaction({ hash: txData?.hash, onSuccess: refetch });

  return (
    <div>
      <div
        style={{ background: newColor, width: 20, height: 20, cursor: 'pointer' }}
        onClick={() => {
          if (address) write();
        }}
        title={`Owner: ${pixelInfo?.owner}\nLast Price: ${pixelInfo?.lastPrice}`}
      />
      <input
        type="color"
        value={newColor}
        onChange={e => setNewColor(e.target.value)}
        style={{ width: 24 }}
      />
      <input
        type="number"
        min={Number(pixelInfo?.lastPrice || 0) + 1}
        value={bidAmount}
        onChange={e => setBidAmount(e.target.value)}
        placeholder="Bid $S"
        style={{ width: 60 }}
      />
      <button onClick={() => write?.()} disabled={!bidAmount || !address}>
        Paint
      </button>
    </div>
  );
}
