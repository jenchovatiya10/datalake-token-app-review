import { BrowserRouter } from 'react-router-dom';
import { GlobalStyle } from './providers/GlobalStyle';
import { ReactNode } from 'react';
import { Web3Modal } from '@web3modal/react';
import { WagmiConfig } from 'wagmi';
import { WalletConnectProvider } from './providers/WalletConnectProvider';
import { useWalletConnect } from './hooks/use-wallet-connect';

const projectId = process.env.REACT_APP_PROJECT_ID || '';

interface Props {
    children: ReactNode;
}

export const Providers = ({ children }: Props) => {
    const { wagmiConfig, ethereumClient } = useWalletConnect();

    return (
        <>
            <WagmiConfig config={wagmiConfig}>
                <WalletConnectProvider>
                    <BrowserRouter>
                        <GlobalStyle />
                        {children}
                    </BrowserRouter>
                </WalletConnectProvider>
            </WagmiConfig>
            <Web3Modal projectId={projectId} ethereumClient={ethereumClient} />
        </>
    );
};
