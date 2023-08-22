import { Address, useAccount, useContractRead } from 'wagmi';
import { useConfig } from './use-config';
import { useMemo } from 'react';
import { nonfungiblePositionManagerAbi } from '../abis/nonfungiblePositionManager';

const usePositionId = (index: number): bigint | undefined => {
    const { nonfungiblePositionManagerAddress } = useConfig();
    const { address } = useAccount();
    try {
        const {
            data: positionId,
            isLoading,
            isError,
        } = useContractRead({
            address: nonfungiblePositionManagerAddress as `0x${string}`,
            abi: nonfungiblePositionManagerAbi,
            functionName: 'tokenOfOwnerByIndex',
            args: [address as Address, BigInt(index)],
            enabled: !!address,
        });
        return useMemo(() => positionId, [positionId, isLoading, isError]);
    } catch (e) {
        console.error('Failed to get position id: ', e);
        return undefined;
    }
};

export default usePositionId;
