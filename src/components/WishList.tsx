import { useContext } from "react";
import { WishListContext } from "../contexts/WishListContext";
import ProductCard from "./ProductCard";

function WishList() {
  const { wishlist } = useContext(WishListContext);

  if (wishlist.length === 0) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center">
        <div className="text-7xl">❤️</div>

        <h1 className="mt-4 text-4xl font-bold text-gray-800">
          Your Wishlist is Empty
        </h1>

        <p className="mt-3 text-lg text-gray-500">
          Save your favourite dishes and order them later.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-[95%] py-10">

      <h1 className="mb-10 text-center text-4xl font-bold text-orange-500">
        ❤️ It's Time to Fulfill Your Wishes
      </h1>

      <div className="flex flex-wrap justify-center gap-8">
        {wishlist.map((food) => (
          <ProductCard
            key={food.id}
            id={food.id}
            name={food.name}
            price={food.price}
            image_url={food.image_url}
            description={food.description}
            rating={food.rating}
            type={food.type}
          />
        ))}
      </div>

    </div>
  );
}

export default WishList;