import { useConfig } from './use-config';
import { useAccount, useBalance } from 'wagmi';
import { mainnet, goerli } from 'wagmi/chains';
import { infuraProvider } from 'wagmi/providers/infura';
import { EthereumClient, w3mConnectors } from '@web3modal/ethereum';
import { configureChains, createConfig } from 'wagmi';

const infuraId = process.env.REACT_APP_INFURA_ID || '';
const projectId =
    process.env.REACT_APP_PROJECT_ID || 'a38a827a594f68501061b14c9dac8b29';

export type WalletConnectState = {
    wagmiConfig: any;
    ethereumClient: EthereumClient | undefined;
    active: boolean;
    account: string | undefined;
    ethBalance: number;
    lakeBalance: number;
    provider: any;
    library: EthereumClient | undefined;
};

export const useWalletConnect = () => {
    const { lakeAddress } = useConfig();

    const { chains, publicClient } = configureChains(
        [goerli],
        [infuraProvider({ apiKey: infuraId })],
    );

    const wagmiConfig = createConfig({
        autoConnect: true,
        connectors: w3mConnectors({ projectId, chains }),
        publicClient,
    });

    const ethereumClient = new EthereumClient(wagmiConfig, chains);

    const { address, isConnected } = useAccount();
    // const ethBalance = useBalance({
    //     address,
    // });
    // const lakeBalance = useBalance({
    //     address,
    //     token: lakeAddress as `0x${string}`,
    // });

    return {
        wagmiConfig,
        ethereumClient,
        active: isConnected,
        account: address,
        ethBalance: 0,
        lakeBalance: 0,
        provider: publicClient,
        library: ethereumClient,
    };
};
