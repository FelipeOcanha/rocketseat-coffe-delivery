import { useContext } from "react";
import { OrderContext } from "../../../contexts/OrderContext";
import { ShopCountItemContainer } from "./styles";

export function ShopCountItem() {
    const { orders } = useContext(OrderContext);
    const total = orders.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <>
            {(total > 0) && (
                <ShopCountItemContainer>{total}</ShopCountItemContainer>
            )}
        </>
    )
}