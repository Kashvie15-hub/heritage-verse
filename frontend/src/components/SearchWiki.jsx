import { useState } from 'react';

// Uses Wikipedia's public REST summary API directly from the browser (same as the original app).
export default function SearchWiki({ onAddItem }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query.trim())}`);
      if (!res.ok) throw new Error('Not found');
      const data = await res.json();
      setResult(data);
    } catch {
      setError('No archive entry found for that search. Try another name.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4">
      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Search the archives (e.g. Angkor Wat)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && search()}
        />
        <button className="btn btn-dark" onClick={search}>Find</button>
      </div>

      {loading && <p className="text-muted">Searching the archives...</p>}
      {error && <p className="text-danger small">{error}</p>}

      {result && (
        <div className="col-md-6 mx-auto">
          <div className="card h-100 border-warning border-2 shadow-lg">
            <div className="card-header bg-transparent text-center border-0 pt-3">
              <span className="badge bg-warning text-dark mb-2">ARCHIVE DISCOVERY</span>
            </div>
            <img
              src={result.thumbnail ? result.thumbnail.source : 'https://images.unsplash.com/photo-1579541591870-dfc7764d8a24?auto=format&fit=crop&q=80&w=1000'}
              className="card-img-top"
              alt={result.title}
              style={{ height: 300, objectFit: 'cover' }}
            />
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold text-center">{result.title}</h5>
              <p className="text-secondary small mb-3 text-center">{result.description || 'Historical Monument'}</p>
              <div className="mb-3 text-start bg-light p-3 rounded small border-start border-3 border-warning">
                {result.extract}
              </div>
              <div className="mt-auto d-grid gap-2">
                <button className="btn btn-outline-danger btn-sm" onClick={() => onAddItem('favorites', result.title)}>
                  <i className="fas fa-heart" /> Add to Favorites
                </button>
                <div className="row g-2">
                  <div className="col-6">
                    <button className="btn btn-primary btn-sm w-100" onClick={() => onAddItem('plans', result.title)}>Plan Visit</button>
                  </div>
                  <div className="col-6">
                    <button className="btn btn-success btn-sm w-100" onClick={() => onAddItem('visited', result.title)}>Mark Visited</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
