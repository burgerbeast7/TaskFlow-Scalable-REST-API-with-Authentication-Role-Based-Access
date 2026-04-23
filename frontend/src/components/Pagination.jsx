import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Pagination — page navigation with prev/next and page numbers.
 */
export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const { page, totalPages, total } = pagination;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        id="pagination-prev"
      >
        <ChevronLeft size={16} />
      </button>

      {getPageNumbers().map((num) => (
        <button
          key={num}
          className={`pagination-btn ${num === page ? 'active' : ''}`}
          onClick={() => onPageChange(num)}
          id={`pagination-page-${num}`}
        >
          {num}
        </button>
      ))}

      <span className="pagination-info">
        of {totalPages} ({total} total)
      </span>

      <button
        className="pagination-btn"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        id="pagination-next"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
