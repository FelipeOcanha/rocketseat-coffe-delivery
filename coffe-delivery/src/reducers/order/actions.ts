import type { CoffeMenu } from "../../data/menu";

export const ActionTypes = {
    ADD_TO_CART: 'ADD_TO_CART',
    REMOVE_FROM_CART: 'REMOVE_FROM_CART',
    INCREASE_QUANTITY: 'INCREASE_QUANTITY',
    DECREASE_QUANTITY: 'DECREASE_QUANTITY',
    INCREASE_QUANTITY_ORDER: 'INCREASE_QUANTITY_ORDER',
    DECREASE_QUANTITY_ORDER: 'DECREASE_QUANTITY_ORDER',
    SAVE_ADDRESS: 'SAVE_ADDRESS',
    SAVE_PAYMENT: 'SAVE_PAYMENT'
} as const;

export function ADD_TO_CART(newOrder: CoffeMenu) {
    return {
         type: ActionTypes.ADD_TO_CART,
                payload: {
                   newOrder
                }
    }
}

export function REMOVE_FROM_CART(id: string) {
    return {
        type: ActionTypes.REMOVE_FROM_CART,
        payload: {
            id
        }
    }
}

export function INCREASE_QUANTITY(id: string) {
    return {
        type: ActionTypes.INCREASE_QUANTITY,
        payload: {
            id
        }
    }
}

export function DECREASE_QUANTITY(id: string) {
    return {
        type: ActionTypes.DECREASE_QUANTITY,
        payload: {
            id
        }
    }
}

export function INCREASE_QUANTITY_ORDER(id: string) {
    return {
        type: ActionTypes.INCREASE_QUANTITY_ORDER,
        payload: {
            id
        }
    }
}

export function DECREASE_QUANTITY_ORDER(id: string) {
    return {
        type: ActionTypes.DECREASE_QUANTITY_ORDER,
        payload: {
            id
        }
    }
}

export function SAVE_ADDRESS(address: string) {
    return {
        type: ActionTypes.SAVE_ADDRESS,
        payload: {
            address
        }
    }
}

export function SAVE_PAYMENT(payment: string) {
    return {
        type: ActionTypes.SAVE_PAYMENT,
        payload: {
            payment
        }
    }
}