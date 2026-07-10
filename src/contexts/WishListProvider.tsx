import type { ReactNode } from "react";
import { useImmer } from "use-immer";
import type { Food } from "../interfaces/food";
import { WishListContext } from "./WishListContext";
import {
  addToWishlist,
  removeFromWishlist,
} from "./WishListActions.ts";

interface WishlistroviderProps {
  children: ReactNode;
}

export function WishListProvider({children}:WishlistroviderProps){
    const [wishlist,setWishList] = useImmer<Food[]>([]);

    return(
        <WishListContext.Provider value={{
            wishlist,

            addToWishlist: (food) =>
          setWishList((draft) => addToWishlist(draft, food)),

        removeFromWishlist: (id) =>
          setWishList((draft) => removeFromWishlist(draft, id)),
        
        isWishlisted: (id) =>
    wishlist.some(item => item.id === id),
        }}>{children}</WishListContext.Provider>
    )
    
}