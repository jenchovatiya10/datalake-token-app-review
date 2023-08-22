import { BigNumberish, ethers } from 'ethers';

export const parseBigNumber = (
    bigNumber: BigNumberish | undefined,
    decimals = 18,
): number =>
    bigNumber ? parseFloat(ethers.utils.formatUnits(bigNumber, decimals)) : 0;
