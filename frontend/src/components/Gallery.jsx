import { useState } from 'react';
import heritageSites from '../data/heritageSites';

export default function Gallery({ onAddItem }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="row g-4" id="heritage-container">
      {heritageSites.map((site) => (
        <div className="col-md-4" key={site.id}>
          <div className="card h-100">
            <img src={site.img} className="card-img-top" alt={site.name} />
            <div className="card-body d-flex flex-column">
              <h5 className="fw-bold">{site.name}</h5>
              <p className="text-secondary small mb-3">{site.desc}</p>

              {openId === site.id && (
                <div className="mb-3 text-start bg-light p-3 rounded small border-start border-3 border-warning">
                  <strong className="text-dark d-block mb-2">Historical Insight:</strong>
                  {site.history}
                </div>
              )}

              <div className="mt-auto">
                <button
                  className="btn btn-sm btn-outline-dark w-100 mb-3"
                  onClick={() => setOpenId(openId === site.id ? null : site.id)}
                >
                  <i className={`fas ${openId === site.id ? 'fa-chevron-up' : 'fa-chevron-down'} me-2`} />
                  Read History
                </button>

                <div className="d-grid gap-2">
                  <button className="btn btn-outline-danger btn-sm" onClick={() => onAddItem('favorites', site.name)}>
                    <i className="fas fa-heart" /> Add to Favorites
                  </button>
                  <div className="row g-2">
                    <div className="col-6">
                      <button className="btn btn-primary btn-sm w-100" onClick={() => onAddItem('plans', site.name)}>Plan Visit</button>
                    </div>
                    <div className="col-6">
                      <button className="btn btn-success btn-sm w-100" onClick={() => onAddItem('visited', site.name)}>Mark Visited</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
