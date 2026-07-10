import type { Draft } from "immer";
import type { Food } from "../interfaces/Food";

export function addToWishlist(
  draft: Draft<Food[]>,
  product: Food
) {
  const exists = draft.some(item => item.id === product.id);

  if (!exists) {
    draft.push(product);
  }
}

export function removeFromWishlist(
  draft: Draft<Food[]>,
  id: number
) {
  const index = draft.findIndex(item => item.id === id);

  if (index !== -1) {
    draft.splice(index, 1);
  }
}