import { NavLink } from 'react-router';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar" aria-label="Navigation principale">
            <span className="navbar-titre">Rick and Morty</span>
            <NavLink to="/" end>Accueil</NavLink>
            <NavLink to="/catalogue">Catalogue</NavLink>
        </nav>
    )
}

export default Navbar;