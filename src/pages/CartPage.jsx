import { useContext, useEffect, useState } from 'react'
import '../App.css'
import { CartContext } from '../context/CartContext'
import { Card, CardActions, CardContent, CardMedia, Rating, Typography } from '@mui/material'
import ProductLists from '../components/ProductLists'
import { useNavigate } from 'react-router-dom'

export default function CartPage(){
    const { cart, clearCart, deleteCartItem } = useContext(CartContext)
    const navigate = useNavigate()

    const handleClick = (id) => {
        navigate(`/product/${id}`)
    }

    
    return (<>
        <div className='bg-white flex w-full items-center justify-between'>
            <p className="md:text-2xl pl-2 pt-4 pb-4 font-semibold">Panier({cart.length})</p>
            <button onClick={clearCart} className="bg-gray-400 rounded-lg hover:bg-gray-300 px-4 py-2 mr-10">Vider le panier</button>
        </div>
        {cart.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 md:grid-cols-6 ... m-1 rounded-2xl gap-1">
                {cart.map((item) => (
                    <Card key={item.id} variant="outlined" onClick={() => handleClick(item.id)} >
                        <CardMedia className="w-full bg-gray-50 rounded-xl" component="img" image={item.images[0]} />
                        <CardContent>
                            <Typography className="font-semibold text-xs md:text-base" sx={{display:'-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient:"vertical", overflow:"hidden", textOverflow:"ellipsis"}} variant="p" component="span">{item.title}. {item.description}</Typography>
                            <Rating name="text-feedback" value={item?.rating || 0} precision={0.5} size="small" readOnly />
                            <Typography className="font-semibold text-xs md:text-base" variant="p" component="div">{item.price} €</Typography>
                        </CardContent>
                        <CardActions className="w-full flex justify-between items-center">
                            <button className="bg-orange-400 hover:border-1 hover:border-black hover:bg-white font-xs px-1">Acheter</button>
                            <button className="border-1 border-black hover:bg-gray-100 hover:border-gray-100 font-xs px-1 " onClick={() => deleteCartItem(item)}>Supprimer</button>
                        </CardActions>
                    </Card>
                ))}
            </div>
            ) : <p className='p-5'>Aucun produit ajouter </p>
            }
    </>)
}