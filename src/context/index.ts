import { WalletConnectState } from '../hooks/use-wallet-connect';
import { createContext } from 'react';

export const WalletConnectContext = createContext<WalletConnectState>({
    wagmiConfig: undefined,
    ethereumClient: undefined,
    active: false,
    account: undefined,
    ethBalance: 0,
    lakeBalance: 0,
    provider: undefined,
    library: undefined,
});
