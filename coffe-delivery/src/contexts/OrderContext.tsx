import { createContext, useReducer, type ReactNode } from "react";
import { coffeData, type CoffeMenu } from "../data/menu";
import { FormaPagamento, orderReducer, type IEnderecoEntrega } from "../reducers/order/reducer";


interface OrderContextProviderProps {
    children: ReactNode;
}

export interface OrderContextType
{
    orders: CoffeMenu[]
    menu: CoffeMenu[],
    enderecoEntrega: IEnderecoEntrega
    formaPagamento: FormaPagamento
    increaseQuantity: (id: string) => void
    decreaseQuantity: (id: string) => void
    addToCart: (newItem: CoffeMenu) => void
    removeFromCart: (id: string) => void,
    increaseQuantityOrder: (id: string) => void,
    decreaseQuantityOrder: (id: string) => void,
    saveAddress: (address: IEnderecoEntrega) => void
    savePaymentMethod: (payment: FormaPagamento) => void
}

export const OrderContext = createContext({} as OrderContextType)

export function OrderContextProvider({children}: OrderContextProviderProps) {

    const [ordersState, dispatch] = useReducer(orderReducer, {
        orders: [],
        menu: [],
        enderecoEntrega: {
            cep: '',
            rua: '',
            numero: 0,
            complemento: '',
            bairro: '',
            cidade: '',
            estado: ''
        },
        formaPagamento: FormaPagamento.Nenhum
    }, (initialState) => {
        return {
            orders: initialState.orders,
            menu: coffeData,
            enderecoEntrega: initialState.enderecoEntrega,
            formaPagamento: initialState.formaPagamento
        }
    })

    const {orders, menu, formaPagamento, enderecoEntrega} = ordersState

    function increaseQuantity(id: string) {
        dispatch({ type: 'INCREASE_QUANTITY', payload: { id } })
    }

    function decreaseQuantity(id: string) {
        dispatch({ type: 'DECREASE_QUANTITY', payload: { id } })
    }

    function addToCart(newItem: CoffeMenu) {
        dispatch({ type: 'ADD_TO_CART', payload: newItem })
    }

    function removeFromCart(id: string) {
        dispatch({ type: 'REMOVE_FROM_CART', payload: { id } })
    }

    function increaseQuantityOrder(id: string) {
        dispatch({ type: 'INCREASE_QUANTITY_ORDER', payload: { id } })
    }

    function decreaseQuantityOrder(id: string) {
        dispatch({ type: 'DECREASE_QUANTITY_ORDER', payload: { id } })
    }

    function saveAddress(address: IEnderecoEntrega) {
        dispatch({ type: 'SAVE_ADDRESS', payload: address })
    }

    function savePaymentMethod(payment: FormaPagamento) {
        dispatch({ type: 'SAVE_PAYMENT_METHOD', payload: payment })
    }

    return (
        <OrderContext.Provider value={{ orders, menu, enderecoEntrega, formaPagamento, increaseQuantity, decreaseQuantity, addToCart, removeFromCart, increaseQuantityOrder, decreaseQuantityOrder, saveAddress, savePaymentMethod }} >
            {children}
        </OrderContext.Provider>
    )

}