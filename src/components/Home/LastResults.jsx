import { lastResults } from "../../data/matches";

function LastResults() {
  return (
    <section className="page-section fade-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Últimos resultados</div>
            <h2 className="section-title">Dentro e fora de casa</h2>
          </div>
          <p className="section-subtitle">
            Acompanhe a sequência recente da ASAF e o desempenho nas principais competições.
          </p>
        </div>
        <div className="grid grid-3">
          {lastResults.map((match) => (
            <article key={match.id} className="card-soft result-card">
              <div className="result-card-body">
                <header className="result-card-header">
                  <span className="result-competition">{match.competition}</span>
                  <span
                    className={`result-pill ${
                      match.result === "Vitória"
                        ? "result-pill-win"
                        : match.result === "Empate"
                        ? "result-pill-draw"
                        : "result-pill-loss"
                    }`}
                  >
                    {match.result}
                  </span>
                </header>
                <div className="result-scoreline">
                  <div className="result-team">
                    <span>ASAF</span>
                    <span className="result-score">{match.score.split("x")[0].trim()}</span>
                  </div>
                  <span className="result-x">x</span>
                  <div className="result-team">
                    <span>{match.opponent}</span>
                    <span className="result-score">{match.score.split("x")[1].trim()}</span>
                  </div>
                </div>
                <footer className="result-footer">
                  <span>{new Date(match.date).toLocaleDateString("pt-BR")}</span>
                  <span>{match.home ? "Em casa" : "Fora"}</span>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LastResults;

