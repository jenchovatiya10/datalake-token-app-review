import { Redirect, Route, Switch } from 'react-router-dom';

import { Demo } from './pages/Demo';
import { Providers } from './Providers';

export const App = () => (
    <Providers>
        <Switch>
            <Route exact path="/" component={Demo} />
            <Redirect exact from="*" to="/" />
        </Switch>
    </Providers>
);
