import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import products from "../services/api/products"
import { Carousel } from "react-responsive-carousel"
import "react-responsive-carousel/lib/styles/carousel.min.css"
import axios from "axios"
import { Rating } from "@mui/material"
import { CartContext } from "../context/CartContext"

export default function ProductDetailPage(){
    const {id} = useParams()
    const [product, setProduct] = useState({})
    const navigate = useNavigate()
    const [image, setImage] = useState([])
    const [count, setCount] = useState(1)
    const [dimensions, setDimensions ] = useState({})
    const { cart,addToCart } = useContext(CartContext)

    useEffect(() => {
        (async() => {
            const productItem = await products(`https://dummyjson.com/products/${id}`)
            setProduct(productItem)
            setImage(productItem.images)
            setDimensions(productItem.dimensions)      
        })()
    }, [])

    const increment = () => {
        setCount((count) => count + 1)
    }
    const decrement = () => {
        if(count > 1)
        {setCount((count) => count - 1)}
    }
    const handleBuy = () => {
        navigate('/login')
    }
    
    return (
        <div className="flex flex-wrap md:flex-nowrap">
            <Carousel className="w-full md:w-auto" showArrows={true} showThumbs={true} showIndicators={false} infiniteLoop={true} showStatus={true} emulateTouch={true} >
                {image.map((item, index) => (
                <div key={index}>
                    <img src={item} />
                </div>
                ))}
            </Carousel>  
            <div>
                <div className="bg-white p-10">
                    <p className="text-base md:text-2xl font-medium">{product.title} - {product.description}</p>
                    <div className="flex">
                        <Rating name="text-feedback" value={product?.rating || 0} precision={0.5} readOnly />
                        <p>{product.rating}</p>
                    </div>
                    <p className="text-base font-medium md:text-xl">{product.price} € -{product.discountPercentage}%</p>
                    <p>Commande minimal: {product.minimumOrderQuantity}</p>
                </div>
                <div className="bg-white mt-1 mb-1 p-10">
                    <p className="text-base md:text-xl font-normal">Détails du produit</p>
                    <img className="border-2 border-black w-32 " src={product.thumbnail} alt={product.title} />
                    <p>Poids: {product.weight}kg</p>
                    <p>Dimensions: {dimensions.width}cm x {dimensions.height}cm x {dimensions.depth}cm</p>

                </div>
                <div className="bg-white p-10">
                    <p className="text-base md:text-xl font-normal">Commande</p>
                    <p className="text-base md:text-xl font-normal">Prix: {product.price} €</p>
                    <p>Livraison: {product.shippingInformation}</p>
                    <p>Garantie: {product.warrantyInformation}</p>
                    <div className="w-60  flex items-center">
                        <span className="hover:bg-gray-200 px-4 border-1 border-black-100 cursor-pointer text-center rounded-l-lg" onClick={decrement}>-</span>
                        <span className="border-y-1 border-black  px-5">Quantité: {count}</span>
                        <span className="hover:bg-gray-200 px-4 border-black border-1  cursor-pointer text-center rounded-r-lg" onClick={increment}>+</span>
                    </div>
                    <button className="w-full bg-orange-400 rounded-lg my-2" onClick={handleBuy}>Acheter</button>
                    <button className="w-full border-1 border-black-100 rounded-lg mb-5 hover:bg-orange-400 hover:border-0" onClick={() => addToCart(product)}>Ajouter au panier</button>
                </div>
                
            </div>
            
        </div>
    )
}