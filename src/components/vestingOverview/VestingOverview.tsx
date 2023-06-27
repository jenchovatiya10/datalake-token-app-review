import { useContext, useEffect, useState } from 'react';

import { IBeneficiaryOverview } from '../../interfaces/beneficiaryOverview.interface';
import { IVestingSchedule } from '../../interfaces/vestingSchedule.interface';
import { JsonRpcProvider } from '@ethersproject/providers';
import { VestingSchedule } from './vestingSchedule/VestingSchedule';
import { Withdraw } from './withdraw/Withdraw';
import { formatVestingScheduleData } from '../../utils/formatVestingScheduleData';
import { useBeneficiaryOverview } from '../../hooks/use-beneficiary-overview';
import { useTgeTimestamp } from '../../hooks/use-tge-timestamp';
import { useWalletConnectClient } from '../../context/ClientContext';

export const VestingOverview = () => {
    const { accounts, web3Provider } = useWalletConnectClient();
    const [vestingSchedules, setVestingSchedules] = useState<
        IVestingSchedule[]
    >([]);
    const [isLoading, setIsLoading] = useState(true);
    const [refresh, setRefresh] = useState(0);

    useEffect(() => {
        const fetchData = async (library: JsonRpcProvider, account: string) => {
            const beneficiaryOverview = await useBeneficiaryOverview(
                library,
                account,
            );
            const tgeTimestamp = await useTgeTimestamp(library);

            const vestingSchedules = beneficiaryOverview.map(
                (el: IBeneficiaryOverview) =>
                    formatVestingScheduleData(el, tgeTimestamp),
            );

            setVestingSchedules(vestingSchedules);
            setIsLoading(false);
        };

        if (web3Provider && accounts) {
            setIsLoading(true);
            fetchData(web3Provider, accounts[0]).catch(console.error);
        }
    }, [web3Provider, accounts, refresh]);

    return (
        <div className="w-full h-full flex justify-between">
            <div className="hidden lg:block w-[77%]">
                <VestingSchedule
                    data={vestingSchedules}
                    isLoading={isLoading}
                />
            </div>
            <div className="w-full lg:w-[21%]">
                <Withdraw
                    data={vestingSchedules}
                    isLoading={isLoading}
                    refresh={() => setRefresh(new Date().getTime())}
                />
            </div>
        </div>
    );
};
