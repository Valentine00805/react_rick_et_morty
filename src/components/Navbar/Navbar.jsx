import { NavLink } from 'react-router';
function Navbar() {
    return (
        <nav aria-label="Navigation principale">
            <NavLink to="/" end>Accueil</NavLink>
            <NavLink to="/catalogue">Catalogue</NavLink>
        </nav>
    )
}

export default Navbar;