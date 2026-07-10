import React, { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

interface CartItemProps {
  id: number;
  name: string;
  image_url: string;
  price: number;
  type: string;
  quantity?: number;
  removeFromCart: (id: number) => void;
}

function CartItem({
  id,
  name,
  image_url,
  price,
  type,
  quantity = 1
}: CartItemProps) {
    const{addToCart,decreaseQuantity,increaseQuantity,removeFromCart} = useContext(CartContext);
  return (
    <div className="flex flex-col items-center gap-5 rounded-xl bg-white p-5 shadow-md md:flex-row">

      <img
        src={image_url}
        alt={name}
        className="h-28 w-36 rounded-lg object-cover"
      />

      <div className="flex-1">

        <h3 className="text-xl font-semibold">
          {name}
        </h3>

        <p className="mt-1 text-gray-500">
          {type === "veg"
            ? "🟢 Veg"
            : "🔴 Non Veg"}
        </p>

        <p className="mt-2 text-xl font-bold text-orange-500">
          ₹{price}
        </p>

      </div>

      <div className="flex flex-col items-center gap-3">

        <div className="flex items-center gap-3">

          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-white" onClick={() => decreaseQuantity(id)}>
            -
          </button>

          <span className="font-semibold">
            {quantity}
          </span>

          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-white" onClick={() => increaseQuantity(id)}>
            +
          </button>

        </div>

        <button
          onClick={() => removeFromCart(id)}
          className="rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
        >
          Remove
        </button>

      </div>

    </div>
  );
}

export default CartItem;