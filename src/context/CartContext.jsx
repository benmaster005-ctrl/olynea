import { createContext, useState } from "react";

export const CartContext = createContext()

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([])

    const addToCart = (product) => {
        const exist = cart.some((p) => p.id === product.id)
        if(!exist){
            setCart([...cart, product])
        }
    };
    const clearCart = () => {
        setCart([]);
    };

    const deleteCartItem = (product) => {
        setCart(cart.filter(item => item.id !== product.id));
    };
    
    return (
        <CartContext.Provider value={{cart, addToCart, setCart, deleteCartItem, clearCart}}>
            {children}
        </CartContext.Provider>
    )
}
