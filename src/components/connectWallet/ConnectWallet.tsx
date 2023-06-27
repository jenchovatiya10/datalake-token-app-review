import { GradientButtonWithIcon } from '../button/gradient/GradientButtonWithIcon';

import keyIcon from '../../assets/icons/key-icon.svg';
import { useContext } from 'react';
import { useWalletConnectClient } from '../../context/ClientContext';

export const ConnectWallet = () => {
    const { connect } = useWalletConnectClient();
    const activate = async () => {
        await connect('5');
    };
    return (
        <div className="w-full h-full absolute flex items-center justify-center top-0 left-0">
            <GradientButtonWithIcon
                size="medium"
                disabled={false}
                text="CONNECT WALLET"
                onClick={activate}
            >
                <img src={keyIcon} alt="key"></img>
            </GradientButtonWithIcon>
        </div>
    );
};
