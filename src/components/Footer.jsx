import { Link } from 'react-router-dom'

export default function Footer(){

    return (
    <footer className="flex flex-col justify-center items-center md:flex-row md:justify-between md:px-15 py-5 text-xs mt-auto bg-black text-white "  >
        <p className='white'>&copy; 2025 MADADIS - Livraison rapide & Paiement sécurise</p>
        <nav>
            <a>Mentions légales |</a>
            <a> CGV |</a>
            <a> Politique de retour |</a>
            <Link to="/contact"> Contact</Link>
        </nav>
    </footer>
    )
}