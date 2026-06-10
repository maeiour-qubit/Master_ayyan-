import { useState, useEffect } from 'react';
import { createPublicClient, http, formatEther } from 'viem';
import { polygon, base } from 'viem/chains';

// Initialize genuine public network gateways
const polygonClient = createPublicClient({
  chain: polygon,
  transport: http('https://polygon-rpc.com'),
});

const baseClient = createPublicClient({
  chain: base,
  transport: http('https://mainnet.base.org'),
});

export interface LiveWalletState {
  polygonNativeBalance: string;
  baseNativeBalance: string;
  isLive: boolean;
  error: string | null;
}

export function useLiveMAEIOURNet(targetWallet: string) {
  const [walletState, setWalletState] = useState<LiveWalletState>({
    polygonNativeBalance: '0.00',
    baseNativeBalance: '0.00',
    isLive: false,
    error: null,
  });

  useEffect(() => {
    if (!targetWallet || !targetWallet.startsWith('0x')) return;

    // Typecast to Hex string for viem compatibility
    const verifiedWallet = targetWallet as `0x${string}`;

    async function fetchRealWorldBalances() {
      try {
        // Parallel batched asynchronous network promises across distinct L2 infrastructures
        const [polyBalance, baseBalance] = await Promise.all([
          polygonClient.getBalance({ address: verifiedWallet }),
          baseClient.getBalance({ address: verifiedWallet }),
        ]);

        setWalletState({
          polygonNativeBalance: Number(formatEther(polyBalance)).toFixed(4),
          baseNativeBalance: Number(formatEther(baseBalance)).toFixed(4),
          isLive: true,
          error: null,
        });
      } catch (err: any) {
        setWalletState((prev) => ({
          ...prev,
          error: err?.message || 'Web3 Network Timeout',
        }));
      }
    }

    // Immediate invocation followed by a deterministic 15-second block refresh cycle
    fetchRealWorldBalances();
    const interval = setInterval(fetchRealWorldBalances, 15000);
    
    return () => clearInterval(interval);
  }, [targetWallet]);

  return walletState;
}
