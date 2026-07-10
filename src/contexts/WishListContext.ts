import { createContext } from "react";
import WishList from "../components/WishList";
import type { Food } from "../interfaces/Food";

export interface WishListType{
    wishlist: Food[];

    addToWishlist: (food: Food) => void;
    removeFromWishlist: (id : number) => void;
    isWishlisted: (id: number) => boolean;
}

export const WishListContext = createContext<WishListType>(null!);