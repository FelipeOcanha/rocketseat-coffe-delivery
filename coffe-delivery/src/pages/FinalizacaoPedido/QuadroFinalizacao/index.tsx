import { CurrencyDollar, MapPin, Timer } from "phosphor-react";
import { DivBase, IcoContainer, LabelBase, LabelContainer, LocationLabel, MoneyLabel, QuadroFinalizacaoContainer, TimerLabel } from "./styles";
import { defaultTheme } from "../../../styles/themes/default";
import { useLocation } from "react-router-dom";

export function QuadroFinalizacao() {

    const location = useLocation();
    const { enderecoEntrega, formaPagamento } = location.state || {};

    console.log(enderecoEntrega);
    console.log(formaPagamento);

    return (
        <QuadroFinalizacaoContainer>
            <IcoContainer>
                <LocationLabel><MapPin size={25} color={defaultTheme['white']} weight="fill" /></LocationLabel>
                <DivBase>
                    <LabelBase>Entrega em <strong>{enderecoEntrega?.rua}, {enderecoEntrega?.numero}</strong></LabelBase>
                    <LabelBase>{enderecoEntrega?.bairro} - {enderecoEntrega?.cidade}, {enderecoEntrega?.estado}</LabelBase>
                </DivBase>
            </IcoContainer>
            <IcoContainer>
                <TimerLabel><Timer size={25} color={defaultTheme['white']} weight="fill" /></TimerLabel>
                <DivBase>
                    <LabelBase>Previsão de Entrega</LabelBase>
                    <LabelContainer>20 - 30 min</LabelContainer>
                </DivBase>
            </IcoContainer>
            <IcoContainer>
                <MoneyLabel><CurrencyDollar size={25} color={defaultTheme['white']} weight="fill" /></MoneyLabel>
                <DivBase>
                    <LabelBase>Pagamento</LabelBase>
                    <LabelContainer>{formaPagamento}</LabelContainer>
                </DivBase>
            </IcoContainer>
        </QuadroFinalizacaoContainer>
    )
}