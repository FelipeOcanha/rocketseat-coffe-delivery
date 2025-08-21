import { useContext } from "react";
import { OrderContext } from "../../../contexts/OrderContext";
import type { IDataMenu } from "../../Home/CardMenu";
import {  CardDemonstracaoItemPedidoContainer, InfoContainer, PhotoContainer, PriceContainer, QuantityButton, QuantityControlContainer, QuantityValue } from "./styles";
import { BotaoRemover } from "./BotaoRemover";

export function CardDemonstracaoItemPedido(values: IDataMenu) {
    const { decreaseQuantityOrder, increaseQuantityOrder, removeFromCart } = useContext(OrderContext)
    return (
        <CardDemonstracaoItemPedidoContainer>
            <PhotoContainer src={values.image} alt={values.name} />
            <InfoContainer>
                <InfoContainer>{values.name}</InfoContainer>
                <QuantityControlContainer>
                    <QuantityButton onClick={() => values.quantity > 0 && decreaseQuantityOrder(values.id)} >–</QuantityButton>
                    <QuantityValue>{values.quantity}</QuantityValue>
                    <QuantityButton onClick={() => increaseQuantityOrder(values.id)}>+</QuantityButton>
                <BotaoRemover onClick={() => removeFromCart(values.id)} />
                </QuantityControlContainer>
            </InfoContainer>
            <PriceContainer>R$ {(values.price * values.quantity).toFixed(2).replace('.', ',')}</PriceContainer>
        </CardDemonstracaoItemPedidoContainer>
);
}
