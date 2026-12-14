import { Link } from 'react-router';

function HomePage() {
  return (
    <>
      <h1>Bienvenue dans l’univers de Rick and Morty</h1>
      <p>
        Explorez tous les personnages de la série grâce à l’API Rick and Morty.
        Recherchez un personnage par son nom, filtrez-les selon leur statut
        (vivant, mort ou inconnu) et consultez la fiche détaillée de chacun :
        espèce, origine, localisation et nombre d’épisodes.
      </p>
      <Link to="/catalogue">Voir le catalogue</Link>
    </>
  );
}

export default HomePage;