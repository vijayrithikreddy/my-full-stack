import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>Welcome to Food Store 🍽️</h1>
      <p>Select your preferred food category.</p>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        <Link to="/veg">
        <button
          style={{
            padding: "12px 30px",
            fontSize: "16px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🥗 Veg
        </button>
        </Link>
        <Link to="/nonveg">
        <button
          style={{
            padding: "12px 30px",
            fontSize: "16px",
            backgroundColor: "crimson",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🍗 Non Veg
        </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;