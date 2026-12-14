import { useEffect, useState } from 'react';
import { getPersonnages } from '../services/personnageService.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import PersonnageGrid from '../components/PersonnageGrid/PersonnageGrid.jsx';
import PersonnageCard from '../components/PersonnageCard/PersonnageCard.jsx';
import SearchBar from '../components/SearchBar/SearchBar.jsx';
import Pagination from '../components/Pagination/Pagination.jsx';

function CataloguePage() {
  const [personnages, setPersonnages] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [recherche, setRecherche] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    let ignore = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getPersonnages(page, recherche, status);
        if (!ignore) {
          setPersonnages(data.results);
          setTotalPages(data.info.pages);
        }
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
  }, [page, recherche, status]);

  function handleRechercheChange(value) {
    setRecherche(value);
    setPage(1);
  }

  function handleStatusChange(value) {
    setStatus(value);
    setPage(1);
  }

  return (
    <>
      <h1>Catalogue</h1>

      <SearchBar
        recherche={recherche}
        onRechercheChange={handleRechercheChange}
        status={status}
        onStatusChange={handleStatusChange}
      />

      {isLoading && <Loader />}

      {!isLoading && error && <ErrorMessage message={error} />}

      {!isLoading && !error && personnages.length === 0 && (
        <p>Aucun résultat.</p>
      )}

      {!isLoading && !error && personnages.length > 0 && (
        <PersonnageGrid>
          {personnages.map((p) => (
            <PersonnageCard
              key={p.id}
              id={p.id}
              name={p.name}
              image={p.image}
              status={p.status}
              species={p.species}
            />
          ))}
        </PersonnageGrid>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  );
}

export default CataloguePage;