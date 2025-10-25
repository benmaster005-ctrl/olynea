import { useState } from 'react'
import '../App.css'

export default function Contact(){
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [objet, setObjet] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log({name, email, objet, message})
        
    }

    return (
        <form onSubmit={handleSubmit} className="form flex text-xs md:text-xs px-10 py-5 md:px-40 space-btw lg:px-100 center wrap">
                <p className='md:text-2xl bg-white w-full text-center mb-5 font-semibold'>Nous-contacter</p>
                <input type="text" placeholder='Nom complet' value={name} onChange={e => setName(e.target.value)}  required/>
                <input type="email" placeholder='Adresse e-mail' value={email} onChange={e => setEmail(e.target.value)}  required/>
                <input type="text" placeholder='Objet du message' value={objet} onChange={e => setObjet(e.target.value)}  required/>
                <textarea name="message" id="" cols="30" rows="10" placeholder='Message' value={message} onChange={(e) => setMessage(e.target.value)} required></textarea>
                <div className="submitButton"><button type="submit">Envoyer un message</button></div>
        </form>
    )
}