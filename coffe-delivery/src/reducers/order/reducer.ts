import { produce } from "immer"
import type { CoffeMenu } from "../../data/menu"

export interface IEnderecoEntrega {
    cep: string,
    rua: string,
    numero: number,
    complemento?: string,
    bairro: string,
    cidade: string,
    estado: string
}

export enum FormaPagamento {
    CartaoCredito = 'Cartão de Crédito',
    CartaoDebito = 'Cartão de Débito',
    Dinheiro = 'Dinheiro',
    Nenhum = 'Nenhum'
}

export interface OrderState {
    orders: CoffeMenu[]
    menu: CoffeMenu[],
    enderecoEntrega: IEnderecoEntrega
    formaPagamento:  FormaPagamento
}

export function orderReducer(state: OrderState, action: any) {
    
    switch (action.type) {
        case 'ADD_TO_CART':
            return produce(state, draft => {
                const existingOrderIndex = draft.orders.findIndex(item => item.id === action.payload.id)

                if (existingOrderIndex !== -1) 
                {
                    if(action.payload.quantity === 0) 
                    {
                        draft.orders.splice(existingOrderIndex, 1)
                    }
                    else
                    {
                        draft.orders[existingOrderIndex].quantity = action.payload.quantity
                    }

                } 
                else if (action.payload && action.payload.quantity > 0) {
                    draft.orders.push(action.payload)
                } 
            })
            
        case 'REMOVE_FROM_CART':
            return produce(state, draft => {
                const index = draft.orders.findIndex(item => item.id === action.payload.id)
                if (index !== -1) {
                    draft.orders.splice(index, 1)
                }
            })
        case 'INCREASE_QUANTITY':
            return produce(state, draft => {
                var index = draft.menu.findIndex(item => item.id === action.payload.id)
                if (index !== -1) {
                    draft.menu[index].quantity += 1
                }
            })
        case 'DECREASE_QUANTITY':
            return produce(state, draft => {
                var index = draft.menu.findIndex(item => item.id === action.payload.id)
                if (index !== -1) {
                    draft.menu[index].quantity -= 1
                }
            })
            case 'INCREASE_QUANTITY_ORDER':
            return produce(state, draft => {
                var index = draft.orders.findIndex(item => item.id === action.payload.id)
                if (index !== -1) {
                    draft.orders[index].quantity += 1
                }
            })
        case 'DECREASE_QUANTITY_ORDER':
            return produce(state, draft => {
                var index = draft.orders.findIndex(item => item.id === action.payload.id)
                if (index !== -1) {
                    draft.orders[index].quantity -= 1
                }
            })
        case 'SAVE_ADDRESS':
            return produce(state, draft => {
                draft.enderecoEntrega = action.payload.address
            })
        case 'SAVE_PAYMENT':
            return produce(state, draft => {
                draft.formaPagamento = action.payload.payment
            })
        default:
            return state
    }
}
