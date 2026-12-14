import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getPersonnage } from '../services/personnageService.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

function PersonnageDetailPage() {
  const { id } = useParams();

  const [personnage, setPersonnage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getPersonnage(id);
        if (!ignore) setPersonnage(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    <>
      <Link to="/catalogue">← Retour au catalogue</Link>

      {isLoading && <Loader />}

      {!isLoading && error && <ErrorMessage message={error} />}

      {!isLoading && !error && personnage && (
        <article>
          <img src={personnage.image} alt={personnage.name} />
          <h1>{personnage.name}</h1>
          <dl>
            <dt>Statut</dt>
            <dd>{personnage.status}</dd>
            <dt>Espèce</dt>
            <dd>{personnage.species}</dd>
            <dt>Genre</dt>
            <dd>{personnage.gender}</dd>
            <dt>Origine</dt>
            <dd>{personnage.origin.name}</dd>
            <dt>Dernière position connue</dt>
            <dd>{personnage.location.name}</dd>
            <dt>Épisodes</dt>
            <dd>{personnage.episode.length}</dd>
          </dl>
        </article>
      )}
    </>
  );
}

export default PersonnageDetailPage;