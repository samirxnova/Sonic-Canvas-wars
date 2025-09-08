import { WagmiConfig } from 'wagmi';
import { wagmiConfig } from '@/lib/wagmiConfig';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <WagmiConfig config={wagmiConfig}>
      {children}
    </WagmiConfig>
  );
}
