import '@uniswap/widgets/fonts.css';

import { SwapWidget, Theme } from '@uniswap/widgets';

import { colors } from '../../../constants/colors';
import { tokens } from './tokenList';
import { useConfig } from '../../../hooks/use-config';
import { useContext } from 'react';
import { useWalletConnectClient } from '../../../context/ClientContext';

export const SwapCustomWidget = () => {
    const { web3Provider } = useWalletConnectClient();
    const {
        chainId,
        lakeAddress,
        swapConvenienceFee,
        swapConvenienceFeeRecipient,
    } = useConfig();

    const theme: Theme = {
        primary: colors.gray[500],
        secondary: colors.gray[500],
        interactive: colors.black[600],
        container: colors.black[600],
        module: colors.black[800],
        outline: colors.black[600],
        fontFamily: 'Kanit-Regular',
    };

    return (
        <div>
            <SwapWidget
                hideConnectionUI
                width="100%"
                provider={web3Provider}
                defaultOutputTokenAddress={lakeAddress}
                convenienceFee={swapConvenienceFee}
                convenienceFeeRecipient={{
                    [chainId]: swapConvenienceFeeRecipient,
                }}
                theme={theme}
                tokenList={tokens}
            />
        </div>
    );
};
