import './SearchBar.css';

function SearchBar({ recherche, onRechercheChange, status, onStatusChange }) {
    return(
        <div className="search-bar">
            <label htmlFor="recherche">Rechercher un personnage</label>
            <input
                id="recherche"
                type="text"
                value={recherche}
                onChange={(e) => onRechercheChange(e.target.value)}
            />
            <label htmlFor="status">Statut</label>
            <select id="status" value={status} onChange={(e) => onStatusChange(e.target.value)}> 
                <option value="">Tous</option>
                <option value="alive">Vivant</option>
                <option value="dead">Mort</option>
                <option value="unknown">Inconnu</option>
            </select>
        </div>
    );
}
export default SearchBar;