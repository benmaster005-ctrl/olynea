import { useParams } from "react-router-dom"
import ProductLists from "../components/ProductLists"

export default function CategoriesProduct(){

    const {categoryName} = useParams()

    return (<>
        <ProductLists src={`https://dummyjson.com/products/category/${categoryName}`}></ProductLists>
    </>)
}