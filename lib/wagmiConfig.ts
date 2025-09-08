import { configureChains, createConfig, WagmiConfig } from 'wagmi';
import { publicProvider } from 'wagmi/providers/public';
import { sonicMainnet, sonicTestnet } from '@/lib/chains';

const { chains, publicClient } = configureChains(
  [sonicMainnet, sonicTestnet],
  [publicProvider()]
);

export const wagmiConfig = createConfig({
  autoConnect: true,
  publicClient,
  chains,
});

// Usage: Wrap your app with <WagmiConfig config={wagmiConfig}>{children}</WagmiConfig>
