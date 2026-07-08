import React, { useContext, useRef, useState } from "react";
import { CartContext } from "../context/CartContext";
import { coupons } from "../data/Coupons";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  let itemTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  

  const deliveryFee = cart.length > 0 ? 40 : 0;
  const platformFee = cart.length > 0 ? 10 : 0;
  const gst = Math.round(itemTotal * 0.05);

  let total = itemTotal + deliveryFee + platformFee + gst;

  if (cart.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "120px",
        }}
      >
        <h1>🛒 Your Cart is Empty</h1>
        <p>Add delicious food to get started.</p>
      </div>
    );
  }
  const couponRef = useRef<HTMLInputElement>(null);
  const [couponPercent, setCouponPercent] = useState(0);
  const [message, setMessage] = useState("");

  const applyCoupon = () => {
    const couponCode = couponRef.current?.value.trim() || " ";

    const coupon = coupons.find(
      (c) => c.code.toUpperCase() === couponCode.toUpperCase()
    );

    if (coupon) {
      setCouponPercent(coupon.discount);
      setMessage(`🎉 Coupon Applied (${coupon.discount}% OFF)`);
    } else {
      setCouponPercent(0);
      setMessage("❌ Invalid Coupon Code");
    }
  };
  itemTotal = itemTotal - (itemTotal * (couponPercent /100));
  total = itemTotal + deliveryFee + platformFee + gst;

  return (
    <div
      style={{
        width: "85%",
        margin: "40px auto",
        fontFamily: "Arial",
      }}
    >
      <h1>🛒 Your Cart ({cart.length} Items)</h1>

      {cart.map((item, index) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            marginTop: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            background: "#fff",
          }}
        >
          {/* Left */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <h3>{index + 1}.</h3>

            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "10px",
                objectFit: "cover",
              }}
            />

            <div>
              <h3>{item.name}</h3>
              <p
                style={{
                  color: "gray",
                }}
              >
                ₹{item.price}
              </p>
            </div>
          </div>

          {/* Quantity */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <button
              onClick={() => decreaseQuantity(item.id)}
              style={{
                padding: "5px 12px",
                cursor: "pointer",
              }}
            >
              -
            </button>

            <h3>{item.quantity}</h3>

            <button
              onClick={() => increaseQuantity(item.id)}
              style={{
                padding: "5px 12px",
                cursor: "pointer",
              }}
            >
              +
            </button>
          </div>

          {/* Total */}
          <div>
            <h3>₹{item.price * item.quantity}</h3>
          </div>

          {/* Remove */}
          <button
            onClick={() => removeFromCart(item.id)}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Remove
          </button>
        </div>
      ))}
      {/* apply coupon */}
      <div>
        <h2>Apply the coupon</h2>
        <input ref={couponRef} type="text" placeholder="Enter coupon here" />
        <button onClick={applyCoupon}>Apply</button>
        <p>{message}</p>
      </div>

      {/* Bill Details */}

      <div
        style={{
          marginTop: "40px",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,.1)",
          background: "#fafafa",
        }}
      >
        <h2>Bill Details</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "15px",
          }}
        >
          <span>Item Total</span>
          <span>₹{itemTotal}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px",
          }}
        >
          <span>Delivery Fee</span>
          <span>₹{deliveryFee}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px",
          }}
        >
          <span>Platform Fee</span>
          <span>₹{platformFee}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px",
          }}
        >
          <span>GST</span>
          <span>₹{gst}</span>
        </div>

        <hr
          style={{
            margin: "20px 0",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "bold",
            fontSize: "22px",
          }}
        >
          <span>To Pay</span>
          <span>₹{total}</span>
        </div>

        <button
          style={{
            width: "100%",
            marginTop: "25px",
            background: "#fc8019",
            color: "white",
            border: "none",
            padding: "16px",
            borderRadius: "10px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Proceed To Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart; 