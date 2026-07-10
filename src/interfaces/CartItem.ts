import type { Food } from "./Food";

export interface CartItem extends Food{
    quantity : number;     
}