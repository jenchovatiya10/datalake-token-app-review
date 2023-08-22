import { Position, tickToPrice } from '@uniswap/v3-sdk';

import { IPositionDetails } from '../interfaces/positionDetails.interface';
import { MAX_TICK } from '../constants/commons';
import { useConfig } from './use-config';
import { useToken } from './use-token';
import { useUniswapPool } from './use-uniswap-pool';
import { parseBigNumber } from '../utils/parseBigNumber';

export const usePositionDetails = (
    positionId: number,
    position: any,
): IPositionDetails | undefined => {
    try {
        const { getPool } = useConfig();
        const pool = getPool(position[2], position[3]);
        const baseToken = useToken(position[2], pool!.token0.symbol);
        const quoteToken = useToken(position[3], pool!.token1.symbol);
        const posDetails = new Position({
            pool: useUniswapPool(position[2], position[3]),
            liquidity: parseBigNumber(position[7], 0),
            tickLower: parseBigNumber(position[5], 0),
            tickUpper: parseBigNumber(position[6], 0),
        });
        return {
            positionId,
            liquidity: posDetails.liquidity,
            tickLower: posDetails.tickLower,
            tickUpper: posDetails.tickUpper,
            lowerPrice:
                posDetails.tickLower === -MAX_TICK
                    ? '0'
                    : tickToPrice(
                          baseToken,
                          quoteToken,
                          position.tickLower,
                      ).toSignificant(),
            upperPrice:
                posDetails.tickUpper === MAX_TICK
                    ? '∞'
                    : tickToPrice(
                          baseToken,
                          quoteToken,
                          position.tickUpper,
                      ).toSignificant(),
            tokenAmount: Number(posDetails.amount0.toSignificant(4)),
            tokenAddress: pool!.token0.address,
            tokenSymbol: pool!.token0.symbol,
            lakeAmount: Number(posDetails.amount1.toSignificant(4)),
        };
    } catch (e) {
        console.error('Failed to get position details: ', e);
    }
};
