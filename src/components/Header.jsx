import { Link, NavLink } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'


function Header(){
    const [count, setCount] = useState(false)
    const { cart } = useContext(CartContext)
    const {userName} = useContext(AuthContext)
    
    useEffect(() => {
        if(cart.length > 0){
            setCount(true)
        }
    })

    return (
        <header className='bg-black px-[15%]'>
            {userName && (
            <div className="bg-white p-2">
                <p className='md:text-xl font-semibold text-black' >Bienvenue {userName}!</p>
            </div>
            )}
            <div className='flex justify-between flex-wrap md:flex-nowrap py-2 items-center w-full font-medium'>
                <Link to="/" title='accueil' className='text-xl w-full md:mr-10 md:w-1/3 text-center md:text-left text-white m-0 pb-1 ' >Olynea</Link>
                <nav className='header-nav flex justify-between text-sm md:text-base w-full text-white '>
                    <NavLink to="/product" className={({isActive}) => isActive ? "active" : undefined} title='produits'>Produits</NavLink>
                    <NavLink to="/category" className={({isActive}) => isActive ? "active" : undefined} title='categories'>Catégories</NavLink>
                    <NavLink to="/cart" className={({isActive}) => isActive ? "active" : undefined} title='panier'>Panier{count && <sup className='text-xs md:text-base'>{cart.length}</sup>}</NavLink>
                    <NavLink to="/contact" className={({isActive}) => isActive ? "active" : undefined} title='contact'>Contact</NavLink>
                </nav>
            </div>

        </header>
    )

}
export default Header