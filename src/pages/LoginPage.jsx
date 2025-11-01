import axios from "axios";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Error from "../components/Error";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const [userName, setUserNames] = useState('');
    const [password, setPassword] = useState('');
    const {user, setUser, setUserName} = useContext(AuthContext)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: {'Content-Type' : 'application/json'},
            body: JSON.stringify({
                username : 'emilys',
                password : 'emilyspass'
            }),
           // credentials: 'include'
        })
        .then(response => response.json())
        .then(data => {
            setUser(data)
            setUserName(userName)
            navigate('/')
        })
    }

    return (
        <form onSubmit={handleSubmit} className="form flex text-xs md:text-xs px-10 py-5 md:px-40 space-btw lg:px-100 center wrap">
                <p className='md:text-2xl bg-white w-full text-center mb-5 font-semibold'>Se connecter</p>
                <input type="text" placeholder='Username' value={userName} onChange={e => setUserNames(e.target.value)}  required/>
                <input type="password" placeholder='Password' value={password} onChange={e => setPassword(e.target.value)}  required/>
                <div className="submitButton"><button type="submit">Connexion</button></div>
        </form>
    )
}
export default LoginPage;