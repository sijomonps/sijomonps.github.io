import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export function Pager({
  page,
  total,
  size,
  onChange,
}: {
  page: number;
  total: number;
  size: number;
  onChange: (next: number) => void;
}) {
  if (total <= size) return null;
  return (
    <div className="pager">
      <span>
        {(page - 1) * size + 1}–{Math.min(page * size, total)} of {total}
      </span>
      <button
        className="icon-btn"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous page"
      >
        <FiChevronLeft />
      </button>
      {page} / {Math.ceil(total / size)}
      <button
        className="icon-btn"
        disabled={page * size >= total}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        <FiChevronRight />
      </button>
    </div>
  );
}

export function Ring({ fraction, split = false }: { fraction: number; split?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className="progress-ring" aria-hidden="true">
      <circle cx="60" cy="60" r="50" stroke={split ? 'var(--coral)' : 'var(--line)'} />
      <circle
        cx="60"
        cy="60"
        r="50"
        pathLength="100"
        stroke="currentColor"
        strokeDasharray="100"
        strokeDashoffset={100 - 100 * fraction}
        transform="rotate(-90 60 60)"
      />
    </svg>
  );
}
