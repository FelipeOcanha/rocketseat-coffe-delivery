import { BaseLocationLabel, HeaderContainer, LocationLabel, ShoppingCartLabel } from "./styles";
import logo from '../../assets/images/Logo.svg';
import {ShoppingCart, MapPin} from 'phosphor-react';
import { defaultTheme } from "../../styles/themes/default";
import { NavLink } from "react-router-dom";
import { ShopCountItem } from "./ShopCountItem";

export function Header() {
    return (
        <HeaderContainer>
            <nav>
                <NavLink to="/" title="MainPage"><img src={logo} alt="Logo" /></NavLink>
            </nav>

            <BaseLocationLabel>
                <LocationLabel>
                    <MapPin size={32} color={defaultTheme['purple-500']} weight="fill"/>
                    Presidente Prudente, SP
                </LocationLabel>

                <nav>
                    <ShoppingCartLabel>
                        <NavLink to="/Checkout" title="Checkout"><ShoppingCart size={32} color={defaultTheme['yellow-700']} weight="fill"/></NavLink>
                        <ShopCountItem />
                    </ShoppingCartLabel>
                </nav>

            </BaseLocationLabel>
        </HeaderContainer>
    )
}