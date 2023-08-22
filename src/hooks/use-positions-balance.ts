import { Address, useAccount, useContractRead } from 'wagmi';
import { parseBigNumber } from '../utils/parseBigNumber';
import { useConfig } from './use-config';
import { useMemo } from 'react';
import { nonfungiblePositionManagerAbi } from '../abis/nonfungiblePositionManager';

const usePositionsBalance = (): number => {
    const { nonfungiblePositionManagerAddress } = useConfig();
    const { address } = useAccount();
    try {
        const {
            data: balance,
            isLoading,
            isError,
        } = useContractRead({
            address: nonfungiblePositionManagerAddress as `0x${string}`,
            abi: nonfungiblePositionManagerAbi,
            functionName: 'balanceOf',
            args: [address as Address],
            enabled: !!address,
            watch: true,
        });
        return useMemo(
            () =>
                typeof balance !== 'undefined' ? parseBigNumber(balance, 0) : 0,
            [balance, isLoading, isError],
        );
    } catch (e) {
        console.error('Failed to get position id: ', e);
        return 0;
    }
};

export default usePositionsBalance;
