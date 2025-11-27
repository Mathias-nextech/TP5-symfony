export default function FilterButtons({ currentFilter, onFilterChange }) {
  const filters = [
    { key: 'all', label: 'Toutes' },
    { key: 'active', label: 'Actives' },
    { key: 'completed', label: 'Terminées' },
  ];

  return (
    <div>
      <h5 className="text-center">Filter les tâches</h5>
      <div className="filter-buttons d-flex justify-content-around">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            className={`btn btn-outline-success ${currentFilter === key ? 'active' : ''}`}
            onClick={() => onFilterChange(key)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
