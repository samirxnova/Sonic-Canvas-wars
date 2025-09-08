import { Chain } from 'viem';

export const sonicMainnet: Chain = {
  id: 146,
  name: 'Sonic',
  network: 'sonic',
  nativeCurrency: { name: 'S', symbol: 'S', decimals: 18 },
  rpcUrls: { default: { http: ['https://rpc.soniclabs.com'] } },
  blockExplorers: { default: { name: 'SonicScan', url: 'https://sonicscan.org' } },
};

export const sonicTestnet: Chain = {
  id: 14601,
  name: 'Sonic Testnet',
  network: 'sonic-testnet',
  nativeCurrency: { name: 'S', symbol: 'S', decimals: 18 },
  rpcUrls: { default: { http: ['https://rpc.testnet.soniclabs.com'] } },
  blockExplorers: { default: { name: 'SonicScan Testnet', url: 'https://testnet.sonicscan.org' } },
};
