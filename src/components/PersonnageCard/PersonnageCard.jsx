//import './PersonnageCard.css';
import { Link } from 'react-router';

function PersonnageCard({ id, name, image, status, species }) {

  return (
    <article className="card">
        <img src={image} alt={name}/>
        <h2><Link to={`/catalogue/${id}`}>{name}</Link></h2>
        <p>{species} · {status}</p>
    </article>
  );
}
export default PersonnageCard;