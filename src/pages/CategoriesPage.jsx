import { useEffect, useState } from 'react'
import '../App.css'
import products from '../services/api/products'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProductLists from '../components/ProductLists'
import Error from '../components/Error'

export default function CategoriesPage(){

    const [categories, setCategories] = useState([])
    const [error, setError] = useState(null)
    const [slug, setSlug] = useState(null)
    const [reload, setReload] = useState(0)
    const [click, setClick] = useState(true)
    const navigate = useNavigate()
    

    useEffect(() => {
        (async() => {
            const categoryList = await products('https://dummyjson.com/products/categories')
            setCategories(categoryList)
        })()
    }, [])

    const handleClick = (slug) => {
        navigate(`/category/${slug}`)
        setSlug(slug)
        setReload(prev => prev + 1)
        setClick(false)
    }
  
    if(error){
        return <Error></Error>
    }
    
    return (<>
        <p className="md:text-2xl bg-white pl-2 pt-4 pb-4 font-semibold">Catégories</p>
        <div className="flex items-start">
            <div className='flex flex-col mt-1 p-2 bg-white w-auto'>
            <div className="md:text-base text-xs font-normal mb-4">Récommander</div>
            {categories.map((category, index) => (
                <Link className="mb-5 text-sm text-black hover:text-gray-500 font-medium" key={index} onClick={() => handleClick(category.slug)} >{category.name}</Link>
            ))}
            </div>
            {click && <ProductLists src={`https://dummyjson.com/products?sortBy=rating&order=desc`} onError={setError}></ProductLists>}
            <ProductLists key={reload} src={`https://dummyjson.com/products/category/${slug}`}></ProductLists>
        </div> 
    </>)
}