import React, { useState } from "react";
import Nav from './comp/nav'
import { BrowserRouter  as Router} from "react-router-dom";
import Rout from "./comp/rout";
import Footer from "./comp/footer";
import Homeproduct from "./comp/home_product";

const App = () => {
    const [cart, setCart] = useState([])
    //Shop page product
    const [shop , setShop] = useState(Homeproduct)
    //Shop search filter
    const [search, setSearch] = useState('')
    //Shop category filter 
    const Filter = (x) => 
    {
        const catefilter = Homeproduct.filter((product) =>
        {
            return product.cat === x
        })
        setShop(catefilter)
    }
    const allcatefilter = () =>
    {
        setShop(Homeproduct)
    }
    //Shop search filter
    const searchlength = (search || []).length === 0
    const searchproduct = () =>
    {
    if(searchlength)
    {
        alert("Please Search Something !")
        setShop(Homeproduct)
    }
    else 
    {
        const searchfilter = Homeproduct.filter((x) =>
        {
            return x.cat === search
        })
        setShop(searchfilter)
    }
    }
    //Add to cart
    const addtocart = (product) =>
    {
        const exist = cart.find((x) => {
            return x.id === product.id 
        })
        if(exist)
        {
            alert("This product is allready in cart")
        }
        else 
        {
            setCart([...cart, {...product, qty:1 }])
            alert("Added to cart")
        }
    }   
    console.log(cart)
    return (
        <>
        <Router>
        <Nav search={search} setSearch={setSearch} searchproduct={searchproduct}/>  
        <Rout setCart={setCart} cart={cart} shop={shop} Filter={Filter} allcatefilter={allcatefilter} addtocart={addtocart}/>
        <Footer />
        </Router> 
        </>
    )
}

export default App;