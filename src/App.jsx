import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyOrders from "./pages/MyOrders";
import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";

function App() {
  
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  return (
    <Router> 

      <Navbar cart={cart} user={user} setUser={setUser} />

<Routes>

<Route path="/" element={<Home cart={cart} setCart={setCart} />} />

<Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />

<Route path="/register" element={<Register />} />

<Route path="/login" element={<Login setUser={setUser} />} />

<Route path="/orders" element={<MyOrders />} />

<Route path="/admin-login" element={<AdminLogin />} />

<Route path="/admin" element={<Admin />} />

</Routes>

    </Router>
  );
}

export default App;