import { BrowserRouter, HashRouter, Route, Routes } from "react-router"
import Home from "./components/Home"
import "./components/Styles.css"
// import Product from "./components/Product"
import Login from "./components/Login"
import Cart from "./components/Cart"
import Products1 from "./components/products1"

function App(){
  return(
    <>
    <HashRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      {/* <Route path="/product" element={<Product/>} /> */}
      <Route   path="/products1" element={<Products1 />} />
      <Route path="/login" element={<Login/>} />
      <Route path="/cart" element={<Cart/>} />
    </Routes>
    </HashRouter>
    </>
  )
}
export default App