import { useContractRead, useAccount, Address } from 'wagmi';
import { IBeneficiaryOverview } from '../interfaces/beneficiaryOverview.interface';
import { useConfig } from './use-config';
import { vestingScheduleAbi } from '../abis/vestingSchedule';
import { useMemo } from 'react';

const useBeneficiaryOverview = (): IBeneficiaryOverview[] => {
    const { vestingScheduleAddress } = useConfig();
    const { address } = useAccount();
    try {
        const { data, isLoading, isError } = useContractRead({
            address: vestingScheduleAddress as `0x${string}`,
            abi: vestingScheduleAbi,
            functionName: 'getBeneficiaryOverview',
            args: [address as Address],
            enabled: !!address,
            watch: true,
        });
        return useMemo(
            () =>
                typeof data !== 'undefined'
                    ? (data as IBeneficiaryOverview[])
                    : [],
            [data, isLoading, isError],
        );
    } catch (e) {
        console.error('Failed to get beneficiary overview: ', e);
        return [];
    }
};

export default useBeneficiaryOverview;
