import Countdown from 'react-countdown';
import { TGE_TIMESTAMP } from '../constants/commons';
import mainPage from '../assets/icons/main-page.png';
import styled from 'styled-components';

export const Demo = () => {
    return (
        <div className="w-full h-[100vh]">
            <div className="w-full h-full z-40 fixed flex items-center justify-center color-gradient-light text-4xl font-kanit-medium font-bold">
                <Countdown date={TGE_TIMESTAMP}></Countdown>
            </div>
            <BackgroundImage className="w-full h-full flex justify-center items-center m-auto blur-[3px] opacity-40" />
        </div>
    );
};

const BackgroundImage = styled.div`
    background-image: url(${mainPage});
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    background-color: #1e1e1e;
`;
