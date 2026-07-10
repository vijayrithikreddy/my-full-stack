import { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { useLocation, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import { FaLocationArrow } from "react-icons/fa";
import { sendOrderEmail } from "../service/EmailService";
import { clearCart } from "../contexts/CartActions";
import { getAddressFromLocation } from "../apis/LocationApis";

function Checkout() {
    const {cart,clearCart} = useContext(CartContext)
    const navigate = useNavigate();
    const location = useLocation();
    const {
        subtotal = 0,
        deliveryFee = 0,
        platformFee = 0,
        discount = 0,
        gst = 0,
        total = 0,
    } = location.state;
 
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMode, setPayment] = useState("upi");
  const upiId = "7396006512@ybl";
const payeeName = "FastLogistics.inc"

const upiUrl = `upi://pay?pa=${upiId}&pn=${payeeName}&am=${total}&cu=INR`;
navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      try {
        const data = await getAddressFromLocation(lat, lng);

        setAddress(data.display_name);
      } catch (error) {
        alert("Unable to fetch address.");
      }
    },
    (error) => {
      alert(error.message);
    }
  );

  const placeOrder = async () =>{
    if (!name || !mobile || !address) {
      alert("Please fill all address details.");
      return;
    }
    if (!paymentMode) {
      alert("Please select a payment method.");
      return;
    }

    const order = {
        order_id: Math.floor(Math.random() * 100000),
      name: name,
      email: email, // Recipient email
	  
      orders: cart.map((item) => ({
        name: item.name,
        units: item.quantity,
        price: item.price,
        image_url: item.image_url,
      })), 
      cost: {
        subtotal : subtotal,
        discount : discount,
        deliveryFee : deliveryFee,
        platformFee : platformFee,
        gst: gst,
        total: total,
      },
      
    }
    alert("Order placed Sucessfully")
    await sendOrderEmail(order);
    clearCart();
    navigate("/cart");

  }

  return (

    <div className="mx-auto grid w-[95%] max-w-7xl gap-8 py-10 lg:grid-cols-3">

      {/* LEFT */}

      <div className="lg:col-span-2 rounded-xl bg-white p-8 shadow-lg">

        <h2 className="mb-8 text-3xl font-bold">
          Delivery Details
        </h2>

        <div className="grid gap-5">

          <input
          value={name}
          onChange={(e)=>setName(e.target.value)}
            type="text"
            placeholder="Full Name"
            className="rounded-lg border p-3 outline-none focus:border-orange-500"
          />

          <input
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="rounded-lg border p-3 outline-none focus:border-orange-500"
          />

          <input
          value={mobile}
          onChange={(e)=>setMobile(e.target.value)}
            type="tel"
            placeholder="Phone Number"
            className="rounded-lg border p-3 outline-none focus:border-orange-500"
          />
<button className="mt-1 flex w-fit items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 font-small text-white transition hover:bg-orange-600">
  <FaLocationArrow />
  Use Current Location
</button>          <textarea
          value={address}
          onChange={(e)=>setAddress(e.target.value)}
            rows={4}
            placeholder="Delivery Address"
            className="rounded-lg border p-3 outline-none focus:border-orange-500"
          />

        </div>

        <h2 className="mt-10 mb-5 text-2xl font-bold">
          Payment Method
        </h2>

        <div className="space-y-4">

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:border-orange-500">

            <input
              type="radio"
              checked={paymentMode === "upi"}
              onChange={() => setPayment("upi")}
            />

            <span>💳 UPI</span>

          </label>
          {paymentMode==="upi" && (
              <div className="mt-6 text-center bg-blue-50 rounded-xl p-5 flex flex-col items-center">
                <QRCode
        value={upiUrl}
        size={220}
    />
                <p className="mt-3">Scan using PhonePe / GPay / Paytm</p>
              </div>
            )}

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:border-orange-500">

            <input
              type="radio"
              checked={paymentMode === "cod"}
              onChange={() => setPayment("cod")}
            />

            <span>💵 Cash on Delivery</span>

          </label>
           {paymentMode==="cod" && (
              <div className="mt-6 bg-green-100 p-5 rounded-xl">
                Cash will be collected during delivery.
              </div>
            )}

        </div>

        <button className="mt-10 w-full rounded-lg bg-orange-500 py-4 text-lg font-semibold text-white transition hover:bg-orange-600" onClick={placeOrder}>

          Place Order

        </button>

      </div>

      {/* RIGHT */}

      <div className="sticky top-24 h-fit rounded-xl bg-white p-6 shadow-lg">

        <h2 className="mb-6 text-2xl font-bold">
          Order Summary
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span>Item Total</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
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

        <div className="mt-8 rounded-lg bg-green-50 p-4">

          <h4 className="font-semibold text-green-700">
            🚀 Estimated Delivery
          </h4>

          <p className="mt-2 text-gray-600">
            10 Minutes
          </p>

        </div>

      </div>

    </div>

  );
}

export default Checkout;