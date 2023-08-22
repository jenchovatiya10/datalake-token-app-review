import { BLOCKS_PER_DAY } from '../constants/commons';
import { useConfig } from './use-config';
import { useLakeCirculationSupply } from './use-lake-circulation-supply';
import { useLakePrice } from './use-lake-price';
import { PublicClient } from 'viem';
import { parseBigNumber } from '../utils/parseBigNumber';

export const useLakeStats = async (client: PublicClient) => {
    const { poolDeploymentBlockNumber } = useConfig();
    const currentBlockNumber = parseBigNumber(await client.getBlockNumber(), 0);
    const pastBlock = currentBlockNumber - BLOCKS_PER_DAY;
    const lakePrice = await useLakePrice();
    const pastLakePrice = await useLakePrice(
        pastBlock < poolDeploymentBlockNumber
            ? poolDeploymentBlockNumber
            : pastBlock,
    );
    const circulationSupply = await useLakeCirculationSupply();
    const pastCirculationSupply = await useLakeCirculationSupply(
        pastBlock < poolDeploymentBlockNumber
            ? poolDeploymentBlockNumber
            : pastBlock,
    );
    return {
        marketCup: circulationSupply * lakePrice,
        pastMarketCup: pastCirculationSupply * pastLakePrice,
        circulationSupply,
        pastCirculationSupply,
        lakePrice,
        pastLakePrice,
        consentsGathered: 0,
        pastConsentsGathered: 0,
    };
};
