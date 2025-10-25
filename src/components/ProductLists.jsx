import { useContext, useEffect, useState } from "react"
import products from "../services/api/products"
import { Card, CardActions, CardContent, CardMedia, Rating, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom"
import "../App.css"

function ProductLists({src, onError}){

    const [product, setProduct] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        (async() => {
            try{
                const fetchProducts = await products(src)
                setProduct(fetchProducts.products)
            }catch(e){
                if(onError){
                    onError(e);
                }
            }
        })()
    }, [])

    const handleClick = (id) => {
        navigate(`/product/${id}`)
    }
    
    
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-cols-6 ... m-1 rounded-2xl gap-1">
        {product.map((item) => (
            <Card key={item.id} variant="outlined" onClick={() => handleClick(item.id)} >
                <CardMedia className="w-full bg-gray-50 rounded-xl" component="img" image={item.images[0]} />
                <CardContent>
                    <Typography className="font-semibold text-xs md:text-base" sx={{display:'-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient:"vertical", overflow:"hidden", textOverflow:"ellipsis"}} variant="p" component="span">{item.title}. {item.description}</Typography>
                    <Rating name="text-feedback" value={item?.rating || 0} precision={0.5} size="small" readOnly />
                    <Typography className="font-semibold text-xs md:text-base" variant="p" component="div">{item.price} €</Typography>
                </CardContent>
            </Card>
        ))}
        </div>
    )

}

export default ProductLists