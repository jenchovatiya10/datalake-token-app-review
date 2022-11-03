import { Redirect, Route, Switch } from 'react-router-dom';

import { Kyc } from './pages/Kyc';
import { Main } from './pages/Main';
import { Providers } from './Providers';

export const App = () => (
    <Providers>
        <Switch>
            <Route exact path="/" component={Main} />
            <Route exact path="/kyc" component={Kyc} />
            <Redirect exact from="*" to="/" />
        </Switch>
    </Providers>
);
