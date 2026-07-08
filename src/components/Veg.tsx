import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import type { Product } from "../interfaces/Product";



function Veg() {
  const{ addToCart } = useContext(CartContext);
  const vegItems: Product[] = [
    {
      id: 1,
      name: "Veg Biryani",
      price: 180,
      image: "https://picsum.photos/200?random=1",
    },
    {
      id: 2,
      name: "Paneer Butter Masala",
      price: 220,
      image: "https://picsum.photos/200?random=2",
    },
    {
      id: 3,
      name: "Masala Dosa",
      price: 120,
      image: "https://picsum.photos/200?random=3",
    },
    {
      id: 4,
      name: "Veg Fried Rice",
      price: 170,
      image: "https://picsum.photos/200?random=4",
    },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h1>🥗 Veg Menu</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {vegItems.map((item) => (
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
                backgroundColor: "green",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
              }} onClick={()=>{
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

export default Veg;