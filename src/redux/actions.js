export const ADD = 'cart/add';
export const DECREASE = 'cart/decrease';
export const REMOVE = 'cart/remove';

export const addToCart = farm => ({ type: ADD, payload: farm });
export const decreaseQuantity = id => ({ type: DECREASE, payload: id });
export const removeFromCart = id => ({ type: REMOVE, payload: id });
