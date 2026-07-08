import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import type { Product } from "../interfaces/Product";



function NonVeg() {
    const {addToCart} = useContext(CartContext);
  const nonVegItems: Product[] = [
    {
      id: 5,
      name: "Chicken Biryani",
      price: 250,
      image: "https://picsum.photos/200?random=5",
    },
    {
      id: 6,
      name: "Butter Chicken",
      price: 300,
      image: "https://picsum.photos/200?random=6",
    },
    {
      id: 7,
      name: "Chicken Fried Rice",
      price: 220,
      image: "https://picsum.photos/200?random=7",
    },
    {
      id: 8,
      name: "Grilled Chicken",
      price: 350,
      image: "https://picsum.photos/200?random=8",
    },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h1>🍗 Non Veg Menu</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {nonVegItems.map((item) => (
          <div
            key={item.id}
            style={{
              width: "220px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "150px",
                borderRadius: "10px",
              }}
            />

            <h3>{item.name}</h3>
            <h4>₹{item.price}</h4>

            <button
              style={{
                backgroundColor: "crimson",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
               onClick={() =>{
                addToCart(item);
               }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NonVeg;