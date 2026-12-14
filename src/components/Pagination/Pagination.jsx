import './Pagination.css';

function Pagination({ page, totalPages, onPageChange }) {

  return (
    <nav className="pagination" aria-label="Pagination">
        <button disabled={page <= 1} onClick={() => onPageChange(page - 1)} type="button">Précédent</button>
        <p>Page {page} sur {totalPages}</p>
        <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} type="button">Suivant</button>
    </nav>
  );
}
export default Pagination;