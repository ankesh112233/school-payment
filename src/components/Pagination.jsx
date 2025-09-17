function Pagination({ page, setPage, hasNext }) {
  return (
    <div className="mt-2 flex items-center gap-2">
      <button
        className="px-2 py-1 border rounded disabled:opacity-50"
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
      >
        Prev
      </button>
      <span>Page {page}</span>
      <button
        className="px-2 py-1 border rounded disabled:opacity-50"
        onClick={() => setPage(page + 1)}
        disabled={!hasNext}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;