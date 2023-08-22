import { useContractRead, useAccount, Address } from 'wagmi';
import { IPositionDetails } from '../interfaces/positionDetails.interface';
import { parseBigNumber } from '../utils/parseBigNumber';
import { usePositionDetailsById } from './use-position-details-by-id';
import { nonfungiblePositionManagerAbi } from '../abis/nonfungiblePositionManager';
import { useConfig } from './use-config';
import { useMemo } from 'react';
import { isPositionActive } from '../utils/isPositionActive';
import { usePositionDetails } from './use-position-details';
import usePositionId from './use-position-id';
import usePositionsBalance from './use-positions-balance';

const usePositions = (): IPositionDetails[] => {
    const { nonfungiblePositionManagerAddress } = useConfig();
    try {
        const positions: IPositionDetails[] = [];
        const balance = usePositionsBalance();
        if (balance > 0) {
            for (let i = 0; i < balance; i++) {
                const positionId = usePositionId(i);

                const {
                    data: position,
                    isLoading: areDetailsLoading,
                    isError: areDetailsError,
                } = useContractRead({
                    address: nonfungiblePositionManagerAddress as `0x${string}`,
                    abi: nonfungiblePositionManagerAbi,
                    functionName: 'positions',
                    args: [positionId!],
                    enabled: !!positionId,
                });

                if (
                    positionId &&
                    position &&
                    isPositionActive(
                        position[2],
                        position[3],
                        parseBigNumber(position[7]),
                    )
                ) {
                    const details = usePositionDetails(
                        parseBigNumber(positionId, 0),
                        position,
                    );
                    if (details) {
                        positions.push(details);
                    }
                }
            }
        }
        return useMemo(() => positions, [balance]);
    } catch (e) {
        console.error('Failed to get positions: ', e);
        return [];
    }
};

export default usePositions;
