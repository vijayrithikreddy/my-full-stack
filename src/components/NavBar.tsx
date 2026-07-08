import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
    let {cart} = useContext(CartContext);
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        backgroundColor: "#2c3e50",
        color: "white",
      }}
    >
      <h2>Food Store</h2>

      <ul
        style={{
          display: "flex",
          listStyle: "none",
          margin: 0,
          padding: 0,
          cursor: "pointer",
        }}
      >
       <li style={{ marginRight: "20px" }}>
  <Link
    to="/"
    style={{
      textDecoration: "none",
      color: "white",
    }}
  >
    Home
  </Link>
</li>

       <li style={{ marginRight: "20px" }}>
  <Link
    to="/register"
    style={{
      textDecoration: "none",
      color: "white",
    }}
  >
    Register
  </Link>
</li>
       <li style={{ marginRight: "20px" }}>
  <Link
    to="/Cart"
    style={{
      textDecoration: "none",
      color: "white",
    }}
  >
    Cart {cart.length}
  </Link>
</li>
      </ul>
    </nav>
  );
}

export default Navbar;