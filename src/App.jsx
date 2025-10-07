import Box from "@mui/material/Box"
import { Shopping } from "./Components/shopping"
import { useEffect, useState } from "react"
import { CartPage } from "./Components/addtocart";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import { Signup } from "./Components/singup";
import { Login } from "./Components/Login";

function App(){
  const [cart , setCart] = useState(() => {
    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems" , JSON.stringify(cart));
  } , [cart]);
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <Shopping cart={cart} setCart={setCart} />} ></Route>
        <Route path="/cart" element={<CartPage cartItems={cart} setCart={setCart}/>} ></Route>
        <Route path="/singup" element={<Signup/>} ></Route>
        <Route path="/Login" element={<Login/>}></Route>
       
      </Routes>
   
    </BrowserRouter>
  
  )
}

export default App