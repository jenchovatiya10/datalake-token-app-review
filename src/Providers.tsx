import { BrowserRouter } from 'react-router-dom';
import { DAppProvider } from '@usedapp/core';
import { GlobalStyle } from './providers/GlobalStyle';
import { ReactNode } from 'react';
import { useConfig } from './hooks/use-config';
import { ClientContextProvider } from './context/ClientContext';

interface Props {
    children: ReactNode;
}

export const Providers = ({ children }: Props) => {
    const { getDappConfig } = useConfig();
    return (
        <DAppProvider config={getDappConfig()}>
            <ClientContextProvider>
                <BrowserRouter>
                    <GlobalStyle />
                    {children}
                </BrowserRouter>
            </ClientContextProvider>
        </DAppProvider>
    );
};
