import { useState } from "react";
import { upcomingMatches } from "../data/matches";
import MatchCard from "../components/Matches/MatchCard";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const competitions = ["Todas", ...new Set(upcomingMatches.map((m) => m.competition))];

function Matches() {
  useRevealOnScroll();
  const [competition, setCompetition] = useState("Todas");
  const [place, setPlace] = useState("Todos"); // Todos | Casa | Fora

  const filtered = upcomingMatches.filter((match) => {
    const compOk = competition === "Todas" || match.competition === competition;
    const placeOk =
      place === "Todos" ||
      (place === "Casa" && match.home) ||
      (place === "Fora" && !match.home);
    return compOk && placeOk;
  });

  return (
    <div className="page-section fade-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Calendário de partidas</div>
            <h1 className="section-title">Próximos jogos da ASAF</h1>
          </div>
          <p className="section-subtitle">
            Confira a agenda de jogos, marque na agenda e venha empurrar o time dentro e fora de
            casa.
          </p>
        </div>

        <div className="matches-filters card-soft">
          <div className="matches-filter-group">
            <span>Campeonato</span>
            <div className="matches-chips">
              {competitions.map((comp) => (
                <button
                  key={comp}
                  className={`chip ${competition === comp ? "chip-active" : ""}`}
                  onClick={() => setCompetition(comp)}
                >
                  {comp}
                </button>
              ))}
            </div>
          </div>
          <div className="matches-filter-group">
            <span>Local</span>
            <div className="matches-chips">
              {["Todos", "Casa", "Fora"].map((option) => (
                <button
                  key={option}
                  className={`chip ${place === option ? "chip-active" : ""}`}
                  onClick={() => setPlace(option)}
                >
                  {option === "Casa" ? "Em casa" : option}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-2">
          {filtered.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
          {!filtered.length && (
            <p>Não há jogos para os filtros selecionados no momento.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Matches;

