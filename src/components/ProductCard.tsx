import  { useContext } from "react";
import "./ProductCard.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { WishListContext } from "../contexts/WishListContext";
import { CartContext } from "../contexts/CartContext";

interface ProductCardProps {
  id: number;
  name: string;
  image_url: string;
  price: number;
  rating: number;
  description: string;
  type: "veg" | "nonveg";
}
function ProductCard(props : ProductCardProps) {
  const {addToWishlist, isWishlisted,removeFromWishlist} = useContext(WishListContext);
  const {addToCart} = useContext(CartContext);
  
  const food = {
  id: props.id,
  name: props.name,
  description: props.description,
  price: props.price,
  rating: props.rating,
  type: props.type,
  image_url: props.image_url,
};

const wishlisted = isWishlisted(food.id);
  return (
    <div className="product-card">

      <img
        src={props.image_url}
        alt={props.name}
        className="product-image"
      />
      

      <div className="product-content">

        {/* Name & Rating */}
        <div className="top-row">
          <h3>{props.name}</h3>

          <span className="rating">
            ⭐ {props.rating}
          </span>
        </div>

        {/* Veg / Non Veg */}
        <div className="food-type">
          {props.type === "veg" ? (
            <span className="veg">🟢 Veg</span>
          ) : (
            <span className="nonveg">🔴 Non Veg</span>
          )}
        </div>

        {/* Description */}
        <p className="description">
          {props.description}
        </p>

        {/* Price & Button */}
        <div className="bottom-row">
    <h2>₹{props.price}</h2>

    <div className="actions">

        <button className="wishlist-btn"  onClick={() =>
    wishlisted
      ? removeFromWishlist(food.id)
      : addToWishlist(food)}>
           {wishlisted? <FaRegHeart /> : <FaHeart/>}
        </button>

        <button className="cart-btn" onClick={() => addToCart(food)}>
            Add +
        </button>

    </div>
</div>

      </div>

    </div>
  );
}

export default ProductCard;