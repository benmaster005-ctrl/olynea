import cover from '../assets/images/cover.jpg'
import { Link } from 'react-router-dom'

import ProductPage from './ProductPage'
import ProductLists from '../components/ProductLists'
import { useContext, useState } from 'react'
import Error from '../components/Error'
import { AuthContext } from '../context/AuthContext'

export default function Home(){
    const [error, setError] = useState(null)
    const {user} = useContext(AuthContext)
    
    return(<>
       <img className='home-img' src={cover} alt="Image de couverture" style={{width:"100%"}}/> 
       <div className="absolute top-20 right-5 md:right-15 ">
            <h1 className="white font-bold text-sm md:text-2xl lg:text-4xl mb-2 " >Explorez, découvrez, aimez</h1>
            <p className="text-xs md:text-xl lg:text-3xl lg:mb-10 mb-2 md:mb-5">
                Des nouveautés chaque semaine. <br />
                Trouvez ce qui vous correspond.
            </p>
            <Link to="/product" className='text-xs hover:bg-white bg-yellow-300 px-2 py-1 rounded-lg md:text-lg md:p-3 lg:text-2xl'>Commencer le shopping</Link>
        </div>
        <div className='bg-white'>
            <p className='md:text-xl font-semibold p-2'>Produits recent</p>    
        </div>
       { error ? <Error></Error> : <ProductLists src="https://dummyjson.com/products?sortBy=id&order=desc&limit=6" onError={setError} ></ProductLists>
       }
    </>)
}