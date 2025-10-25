import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer(){

    return (
    <footer >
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