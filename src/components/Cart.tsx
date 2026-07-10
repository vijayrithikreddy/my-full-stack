import { useContext, useRef, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import CartItem from "./CartItem";
import { coupons } from "../data/Coupons";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = cart.length ? 40 : 0;
  const platformFee = cart.length ? 10 : 0;
  let gst = Math.round(subtotal * 0.05);
  let total = subtotal + deliveryFee + platformFee + gst;

  if (cart.length === 0) {
    return (
      <div className="flex h-[70vh] flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-orange-500">
          🛒 Your Cart is Empty
        </h1>

        <p className="mt-4 text-gray-500">
          Add your favourite food to continue.
        </p>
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
  const discount = subtotal * (couponPercent / 100);
  const discountedTotal = subtotal - discount;
  gst = Math.round(subtotal * 0.05);
  total = discountedTotal + deliveryFee + platformFee + gst;
   const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported.");
    return;
  }
};

  
  

  return (
    <div className="mx-auto grid w-[95%] max-w-7xl gap-8 py-10 lg:grid-cols-3">

      {/* Left */}

      <div className="lg:col-span-2">

        <h2 className="mb-6 text-3xl font-bold">
          My Cart ({cart.length})
        </h2>

        <div className="space-y-5">

          {cart.map((item) => (
  <CartItem
    key={item.id}
    id={item.id}
    name={item.name}
    image_url={item.image_url}
    price={item.price}
    type={item.type}
    quantity={item.quantity}
    removeFromCart={removeFromCart}
  />
))}

        </div>

      </div>

      {/* Right */}

      {/* Right */}

<div className="sticky top-24 h-fit rounded-xl bg-white p-6 shadow-lg">

  {/* Coupon Section */}

  <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4">

    <h3 className="mb-3 text-lg font-semibold">
      🎁 Apply Coupon
    </h3>

    <div className="flex gap-2">

      <input
        ref={couponRef}
        type="text"
        placeholder="Enter coupon code"
        className="flex-1 rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-orange-500"
      />

      <button className="rounded-lg bg-orange-500 px-5 py-2 font-medium text-white transition hover:bg-orange-600" onClick={applyCoupon}>
        Apply
      </button>

    </div>
    <p>{message}</p>

    <div className="mt-4 rounded-lg bg-green-50 p-3">

      <p className="font-medium text-green-700">
        💸 Available Coupons
      </p>

      <div className="mt-2 space-y-2 text-sm">

        <p>
          <span className="font-semibold text-orange-500">
            NEW50
          </span>{" "}
          - ₹50 OFF on Total value
        </p>

        <p>
          <span className="font-semibold text-orange-500">
            SAVE10
          </span>{" "}
          - Save 10% on Bill
        </p>

        <p>
          <span className="font-semibold text-orange-500">
            SAVE20
          </span>{" "}
          - Save 20% on Bill
        </p>

      </div>

    </div>

  </div>

  {/* Bill Details */}

  <h2 className="mb-6 text-2xl font-bold">
    Bill Details
  </h2>

  <div className="space-y-4">

    <div className="flex justify-between">
      <span>Item Total</span>
      <span>₹{subtotal}</span>
    </div>
    <div className="flex justify-between">
      <span>Coupon Discount</span>
      <span>-₹{discount}</span>
    </div>

    <div className="flex justify-between">
      <span>Delivery Fee</span>
      <span>₹{deliveryFee}</span>
    </div>

    <div className="flex justify-between">
      <span>Platform Fee</span>
      <span>₹{platformFee}</span>
    </div>

    <div className="flex justify-between">
      <span>GST</span>
      <span>₹{gst}</span>
    </div>

    <hr />

    <div className="flex justify-between text-xl font-bold">
      <span>Grand Total</span>
      <span>₹{total}</span>
    </div>

  </div>

 <button
  className="mt-8 w-full rounded-lg bg-orange-500 py-4 font-semibold text-white transition hover:bg-orange-600"
  onClick={() =>
    navigate("/checkout", {
      state: {
        subtotal,
        deliveryFee,
        platformFee,
        gst,
        total,
      },
    })
  }
>
  Proceed to Checkout
</button>

</div>
      
    </div>
  );
}

export default Cart;