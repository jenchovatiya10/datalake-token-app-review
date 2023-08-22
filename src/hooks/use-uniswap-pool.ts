import { Pool } from '@uniswap/v3-sdk';
import { useConfig } from './use-config';
import { useToken } from './use-token';
import { useMemo } from 'react';
import { useContractRead } from 'wagmi';
import { uniswapV3PoolAbi } from '../abis/uniswapV3Pool';

export interface Immutables {
    fee: number;
    tickSpacing: number;
}

export const useUniswapPool = (
    baseTokenAddress: string,
    quoteTokenAddress: string,
    blockTag?: number,
) => {
    const { getPool } = useConfig();
    const pool = getPool(baseTokenAddress, quoteTokenAddress);
    const baseToken = useToken(baseTokenAddress, pool!.token0.symbol);
    const quoteToken = useToken(quoteTokenAddress, pool!.token1.symbol);
    const fee = usePoolFee(pool!.poolAddress);
    const liquidity = usePoolLiquidity(pool!.poolAddress, blockTag);
    const slot = usePoolSlot(pool!.poolAddress, blockTag);
    return new Pool(
        baseToken,
        quoteToken,
        fee,
        slot![0].toString(),
        liquidity.toString(),
        slot![1],
    );
};

const usePoolFee = (address: string) => {
    const { data, isLoading, isError } = useContractRead({
        address: address as `0x${string}`,
        abi: uniswapV3PoolAbi,
        functionName: 'fee',
    });
    return useMemo(
        () => (typeof data !== 'undefined' ? data : 0),
        [data, isLoading, isError],
    );
};

const usePoolLiquidity = (address: string, blockNumber?: number) => {
    const { data, isLoading, isError } = useContractRead({
        address: address as `0x${string}`,
        abi: uniswapV3PoolAbi,
        functionName: 'liquidity',
        blockNumber: blockNumber ? BigInt(blockNumber) : undefined,
    });
    return useMemo(
        () => (typeof data !== 'undefined' ? data : 0n),
        [data, isLoading, isError],
    );
};

const usePoolSlot = (address: string, blockNumber?: number) => {
    const { data, isLoading, isError } = useContractRead({
        address: address as `0x${string}`,
        abi: uniswapV3PoolAbi,
        functionName: 'slot0',
        blockNumber: blockNumber ? BigInt(blockNumber) : undefined,
    });
    return useMemo(() => data, [data, isLoading, isError]);
};
