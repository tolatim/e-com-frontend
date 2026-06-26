import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Shop from "../pages/Shop";
import Login from "../pages/Login";
import WishlistPage from "../pages/WishlistPage";
import Register from "../pages/Register";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import AboutUs from "../pages/AboutPage";
import Contact from "../pages/Contact";

function AppRoutes() {
    return(
        <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/shop" element={<Shop />} /> 
            <Route path="/login" element={<Login />} /> 
            <Route path="/register" element={<Register />} /> 
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/Cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
        </Routes>
    )
}

export default AppRoutes;