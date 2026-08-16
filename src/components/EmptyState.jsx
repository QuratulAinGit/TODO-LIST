import "../styles/EmptyState.css";

const MESSAGES = {
  all: "The ledger is blank. Add your first entry above.",
  active: "Nothing outstanding. Every entry is settled.",
  done: "No entries settled yet. Strike one off to see it here."
};

export default function EmptyState({ filter }) {
  return (
    <div className="empty-state">
      <span className="empty-state__glyph">§</span>
      <p className="empty-state__text">{MESSAGES[filter]}</p>
    </div>
  );
}
