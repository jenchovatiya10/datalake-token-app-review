import { useContext, useEffect, useState } from 'react';
import { useAccount } from 'wagmi';

import { AccountMetric } from './AccountMetric';
import { ConnectWallet } from '../connectWallet/ConnectWallet';
import { IBeneficiaryOverview } from '../../interfaces/beneficiaryOverview.interface';
import { ProgressChart } from './progressChart/ProgressChart';
import { REFRESH_LAKE_PRICE_INTERVAL } from '../../constants/commons';
import { WalletConnectContext } from '../../context';
import dropIcon from '../../assets/icons/drop-icon.svg';
import { formatVestingScheduleData } from '../../utils/formatVestingScheduleData';
import lockClosedIcon from '../../assets/icons/lock-closed-icon.svg';
import lockOpenIcon from '../../assets/icons/lock-open-icon.svg';
import useBeneficiaryOverview from '../../hooks/use-beneficiary-overview';
import { useLakePrice } from '../../hooks/use-lake-price';
import usePositions from '../../hooks/use-positions';
import useTgeTimestamp from '../../hooks/use-tge-timestamp';

export const AccountOverview = () => {
    const { lakeBalance } = useContext(WalletConnectContext);
    const { address } = useAccount();
    const [lakePrice, setLakePrice] = useState(0);
    const [totalLocked, setTotalLocked] = useState(0);
    const [totalUnlocked, setTotalUnlocked] = useState(0);
    const [totalAllocated, setTotalAllocated] = useState(0);
    const beneficiaryOverview = useBeneficiaryOverview();
    const tgeTimestamp = useTgeTimestamp();
    const positions = usePositions();

    useEffect(() => {
        updatePrice().catch(console.error);
        const interval = setInterval(() => {
            updatePrice().catch(console.error);
        }, REFRESH_LAKE_PRICE_INTERVAL);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        let locked = 0;
        let unlocked = 0;
        let allocated = 0;
        const vestingSchedules = beneficiaryOverview.map(
            (el: IBeneficiaryOverview) =>
                formatVestingScheduleData(el, tgeTimestamp),
        );

        vestingSchedules.map((el) => {
            locked = locked + el.allocatedAmount - el.unlockedAmount;
            unlocked = unlocked + el.unlockedAmount - el.withdrawnAmount;
            allocated = allocated + el.allocatedAmount;
        });
        setTotalLocked(locked);
        setTotalUnlocked(unlocked);
        setTotalAllocated(allocated);
    }, [beneficiaryOverview, tgeTimestamp]);

    const updatePrice = async () => {
        setLakePrice(await useLakePrice());
    };

    return (
        <div className="w-full h-full bg-black-800 rounded-[42px] inset-shadow relative">
            <div
                className={`w-full h-full flex flex-col items-center px-4 lg:px-16 py-6 lg:py-10 ${
                    address ? '' : 'blur-sm pointer-events-none'
                }`}
            >
                <div className="w-full font-kanit-medium color-gray-gradient text-shadow text-3xl tracking-[.12em] mb-4 lg:mb-7 text-center lg:text-left">
                    YOUR ACCOUNT
                </div>
                <div className="w-full h-full flex flex-col lg:flex-row items-center justify-center bg-black-600 rounded-[28px] box-shadow lg:mb-5">
                    <div className="w-4/5 lg:w-1/2 h-full mx-4 flex justify-center lg:pl-2 pt-4 lg:pt-10">
                        <ProgressChart
                            unlocked={(totalUnlocked * 100) / totalAllocated}
                            locked={(totalLocked * 100) / totalAllocated}
                        />
                    </div>
                    <div className="w-full lg:w-1/2 h-full flex flex-col lg:ml-3 lg:mr-5 lg:py-4 pb-4 px-4 lg:px-0 justify-between">
                        <AccountMetric
                            title={'LOCKED $LAKE'}
                            iconSrc={lockClosedIcon}
                            value={totalLocked}
                            usdValue={totalLocked * lakePrice}
                            showDecimals={true}
                            fontColor={'text-gray-500'}
                        />
                        <AccountMetric
                            title={'UNLOCKED $LAKE'}
                            iconSrc={lockOpenIcon}
                            value={totalUnlocked}
                            usdValue={totalUnlocked * lakePrice}
                            showDecimals={true}
                        />
                        <AccountMetric
                            title={'TOTAL $LAKE'}
                            iconSrc={lockOpenIcon}
                            value={totalLocked + totalUnlocked + lakeBalance}
                            usdValue={
                                (totalLocked + totalUnlocked + lakeBalance) *
                                lakePrice
                            }
                            showDecimals={true}
                        />
                        <AccountMetric
                            title={'ACTIVE LP POSITIONS'}
                            iconSrc={dropIcon}
                            value={positions.length}
                            showDecimals={false}
                        />
                    </div>
                </div>
            </div>
            {!address && <ConnectWallet />}
        </div>
    );
};
