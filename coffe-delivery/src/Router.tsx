import {Routes, Route} from 'react-router-dom';

import {Home} from './pages/Home'
import { MasterPage } from './layouts/DefaultLayout/MasterPage';
import { Checkout } from './pages/Checkout';
import { FinalizacaoPedido } from './pages/FinalizacaoPedido';

export function Router() {

    return (
        <Routes>
            <Route path="/" element={<MasterPage />}>
                <Route path="/" element={<Home />}/>
                <Route path="/Checkout" element={<Checkout />} />
                <Route path="/FinalizacaoPedido" element={<FinalizacaoPedido />} />
            </Route>
        </Routes>

    )

}