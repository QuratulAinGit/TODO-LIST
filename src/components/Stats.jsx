import "../styles/Stats.css";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "done", label: "Done" }
];

export default function Stats({
  total,
  remaining,
  filter,
  onFilterChange,
  onClearCompleted,
  hasCompleted
}) {
  return (
    <div className="stats">
      <span className="stats__count">
        {remaining} of {total} outstanding
      </span>

      <div className="stats__filters" role="tablist" aria-label="Filter entries">
        {FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={filter === item.key}
            className={`stats__filter${
              filter === item.key ? " stats__filter--active" : ""
            }`}
            onClick={() => onFilterChange(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="stats__clear"
        onClick={onClearCompleted}
        disabled={!hasCompleted}
      >
        Clear settled
      </button>
    </div>
  );
}
