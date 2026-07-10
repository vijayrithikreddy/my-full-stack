import { createContext } from "react";
import type { CartItem } from "../interfaces/CartItem";
import type { Food } from "../interfaces/Food";

export interface CartContextType{
    cart : CartItem[];

    addToCart: (product: Food) => void;
    removeFromCart: (id: number) => void;
    increaseQuantity: (id: number) => void;
    decreaseQuantity: (id: number) => void;
    clearCart: () => void;

   
}

export const CartContext = createContext<CartContextType>(null!);