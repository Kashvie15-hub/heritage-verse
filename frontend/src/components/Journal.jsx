export default function Journal({ journal, onRemoveItem }) {
  const lists = [
    { key: 'favorites', title: 'My Favorites', empty: 'No favorites added yet' },
    { key: 'plans', title: 'Future Expeditions', empty: 'Plan your next trip here' },
    { key: 'visited', title: 'Past Journeys', empty: 'Keep track of your travels' },
  ];

  return (
    <div className="row g-4">
      {lists.map(({ key, title, empty }) => (
        <div className="col-md-4" key={key}>
          <h6 className="fw-bold">{title}</h6>
          <ul className="list-group list-group-flush">
            {journal[key].length === 0 ? (
              <li className="list-group-item text-muted fst-italic bg-transparent border-0">{empty}</li>
            ) : (
              journal[key].map((name) => (
                <li key={name} className="list-group-item d-flex justify-content-between align-items-center bg-transparent">
                  <span><i className="fas fa-map-marker-alt me-2 text-muted small" />{name}</span>
                  <button className="btn btn-sm text-danger" onClick={() => onRemoveItem(key, name)}>
                    <i className="fas fa-trash" />
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
