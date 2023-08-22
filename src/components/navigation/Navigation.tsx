import horizontalLogo from './../../assets/icons/horizontal-logo.png';
import { Web3Button } from '@web3modal/react';

export const Navigation = () => (
    <nav className="relative flex flex-wrap items-center justify-between py-3">
        <div className="w-full flex items-center justify-between">
            <div>
                <img
                    className="w-[35vw] lg:w-[18rem]"
                    src={horizontalLogo}
                    alt="logo"
                ></img>
            </div>

            <div className="flex items-center justify-end">
                <Web3Button />
            </div>
        </div>
    </nav>
);
