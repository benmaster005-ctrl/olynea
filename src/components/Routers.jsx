import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import ProductPage from "../pages/ProductPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import CategoriesPage from "../pages/CategoriesPage";
import CartPage from "../pages/CartPage";
import LoginPage from "../pages/LoginPage";


function Routers(){

    return (<>
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/product' element={<ProductPage />} />
            <Route path='/category' element={<CategoriesPage />} />
            <Route path='/cart' element={<CartPage />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/product/:id' element={<ProductDetailPage />}></Route>
            <Route path='/category/:categoryName' element={<CategoriesPage />} ></Route>
            <Route path='/login' element={<LoginPage />}></Route>
      </Routes>
    </>)
}
export default Routers