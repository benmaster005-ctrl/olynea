import { useState } from 'react'
import '../App.css'
import ProductLists from "../components/ProductLists"
import Error from '../components/Error'



function ProductPage(){
const [error, setError] = useState(null)

    return (
        <>
        {error ? <Error></Error> : <ProductLists src="https://dummyjson.com/products?limit=25" onError={setError}></ProductLists>} 
        </>
    )
}
export default ProductPage 