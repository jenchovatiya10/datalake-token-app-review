import { BigNumber } from 'ethers';

export interface IBeneficiaryOverview {
    name: string;
    terms: bigint;
    cliff: bigint;
    duration: bigint;
    allocatedAmount: bigint;
    withdrawnAmount: bigint;
}
