function MatchCard({ match }) {
  const date = new Date(match.date);

  return (
    <article className="card-soft match-card">
      <header className="match-card-header">
        <span className="match-competition">{match.competition}</span>
        <span className={`match-home-tag ${match.home ? "home" : "away"}`}>
          {match.home ? "Em casa" : "Fora"}
        </span>
      </header>
      <div className="match-body">
        <div className="match-team">
          <span className="match-team-name">ASAF</span>
        </div>
        <span className="match-vs">vs</span>
        <div className="match-team">
          <span className="match-team-name">{match.opponent}</span>
        </div>
      </div>
      <footer className="match-footer">
        <div>
          <strong>{date.toLocaleDateString("pt-BR")}</strong>
          <span>{match.time}</span>
        </div>
        <div className="match-venue">
          <span>{match.venue}</span>
        </div>
      </footer>
    </article>
  );
}

export default MatchCard;

