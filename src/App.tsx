import { Redirect, Route, Switch } from 'react-router-dom';
import { Page } from './components/page/Page';

import { Main } from './pages/Main';
import { Providers } from './Providers';

export const App = () => (
    <Providers>
        <Switch>
            <Route exact path="/" component={Main} />
            <Route path='/kyc' component={() => { 
     window.location.href = 'https://app.fractal.id/authorize?client_id=NKNFUpTQRFpWcFKl4vDSrWTDT6OX2cnXtW7EVxgmm-I&redirect_uri=https%3A%2F%2Fdata-lake.co&response_type=code&scope=contact%3Aread%20verification.basic%3Aread%20verification.basic.details%3Aread%20verification.liveness%3Aread%20verification.liveness.details%3Aread'; 
     return null;
}}/>
        </Switch>
    </Providers>
);
