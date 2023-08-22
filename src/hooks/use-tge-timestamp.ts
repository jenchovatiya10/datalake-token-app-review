import { useContractRead } from 'wagmi';
import { parseBigNumber } from '../utils/parseBigNumber';
import { useConfig } from './use-config';
import { vestingScheduleAbi } from '../abis/vestingSchedule';
import { useMemo } from 'react';

const useTgeTimestamp = (): number => {
    const { vestingScheduleAddress } = useConfig();
    try {
        const { data, isLoading, isError } = useContractRead({
            address: vestingScheduleAddress as `0x${string}`,
            abi: vestingScheduleAbi,
            functionName: 'tgeTimestamp',
            watch: false,
        });
        return useMemo(
            () => (typeof data !== 'undefined' ? parseBigNumber(data, 0) : 0),
            [data, isLoading, isError],
        );
    } catch (e) {
        console.error('Failed to get TGE timestamp: ', e);
        return 0;
    }
};

export default useTgeTimestamp;
