import "../styles/Header.css";

function todaysDate() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

export default function Header() {
  return (
    <header className="ledger-header">
      <span className="ledger-header__eyebrow">Volume I</span>
      <h1 className="ledger-header__title">The Daily Ledger</h1>
      <p className="ledger-header__subtitle">
        Enter what needs doing. Strike it when it's done.
      </p>
      <span className="ledger-header__date">{todaysDate()}</span>
    </header>
  );
}
