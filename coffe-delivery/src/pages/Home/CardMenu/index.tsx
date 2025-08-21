import { ShoppingCartSimple } from "phosphor-react";
import { CardMenuContainer, DescriptionContainer, FooterContainer, PriceLabelContainer, PhotoContainer, PriceContainer, QuantityButton, QuantityControlContainer, QuantityValue, ShoppingLabel, TagContainer, TagsBodyContainer, TitleContainer, AddCartButton } from "./styles";
import { defaultTheme } from "../../../styles/themes/default";
import { useContext } from "react";
import { OrderContext } from "../../../contexts/OrderContext";

export interface IDataMenu {
    id: string;
    price: number;
    name: string;
    image: string;
    tags: string[];
    quantity: number;
    description?: string;
}

export function CardMenu(values: IDataMenu) {

    const { addToCart, decreaseQuantity, increaseQuantity } = useContext(OrderContext)

    return (
        <>
            <CardMenuContainer>
                <PhotoContainer src={values.image} alt={values.name} />
                <TagsBodyContainer>{values.tags.map(tag => (<TagContainer key={tag}>{(tag.toUpperCase())}</TagContainer>))}</TagsBodyContainer>
                <TitleContainer>{values.name}</TitleContainer>
                <DescriptionContainer>{values.description}</DescriptionContainer>
                <FooterContainer>
                    <PriceLabelContainer>R$</PriceLabelContainer> <PriceContainer>{values.price.toFixed(2).replace('.', ',')}</PriceContainer>
                    <QuantityControlContainer>
                        <QuantityButton onClick={() => values.quantity > 0 && decreaseQuantity(values.id)} >–</QuantityButton>
                            <QuantityValue>{values.quantity}</QuantityValue>
                        <QuantityButton onClick={() => increaseQuantity(values.id)}>+</QuantityButton>
                    </QuantityControlContainer>
                </FooterContainer>
                <ShoppingLabel>
                    <AddCartButton onClick={() => addToCart(values)} >
                        <ShoppingCartSimple size={23} color={defaultTheme['white']} weight="fill" />
                    </AddCartButton>
                </ShoppingLabel>
            </CardMenuContainer>
        </>
    )
}