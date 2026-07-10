import { BrowserRouter, Routes, Route } from "react-router-dom";
import WishList from "./components/WishList";
import HeroSection from "./components/HeroSection";
import Body from "./components/Body";
import NavBar from "./components/NavBar";
import { useState } from "react";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Register from "./components/Register";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";

function App() {
  const [search, setSearch] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>

      <NavBar isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn} />

      <Routes>

        <Route
          path="/"
          element={
            <>
              <HeroSection
                search={search}
                setSearch={setSearch}
              />

              <Body search={search} />
            </>
          }
        />

        <Route
          path="/wishlist"
          element={<WishList />}
        />
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn}/>}/>
        

      </Routes>
      <ToastContainer
        position="bottom-right"
        style={{
    bottom: "30px",
  }}
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
      

    </BrowserRouter>
    
  );
}

export default App;