import { Link } from "react-router-dom";
import logo from "/image.png";
import { upcomingMatches } from "../../data/matches";

function Hero() {
  const nextMatch = upcomingMatches[0];
  const date = nextMatch ? new Date(nextMatch.date) : null;

  return (
    <section className="hero fade-section">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            ASAF Futsal Oficial
          </div>
          <h1 className="hero-title">
            <span>Futsal</span> <span className="hero-title-accent">de arquibancada cheia</span>
          </h1>
          <p className="hero-subtitle">
            A casa oficial da ASAF Futsal. Próximos jogos, elenco completo, história e conquistas
            do clube que carrega o nome da cidade nas quadras.
          </p>
          <div className="hero-actions">
            <Link to="/proximos-jogos" className="btn-primary">
              Próximo jogo
            </Link>
            <Link to="/elenco" className="btn-secondary">
              Ver elenco completo
            </Link>
          </div>
          <div className="hero-meta">
            <div className="hero-meta-item">
              <strong>Ingressos online</strong>
              <span>Em breve, compra 100% digital para a torcida.</span>
            </div>
            <div className="hero-meta-item">
              <strong>Torcida conectada</strong>
              <span>Login do torcedor e área exclusiva planejados.</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-badge">
              <img src={logo} alt="Escudo ASAF" />
            </div>
            <div className="hero-pitch">
              <div className="hero-pitch-left">
                <div>
                  <div className="next-match-label">Próximo jogo</div>
                  {nextMatch && (
                    <>
                      <div className="next-match-main">
                        ASAF x {nextMatch.opponent}
                      </div>
                      <div className="next-match-details">
                        {date &&
                          date.toLocaleDateString("pt-BR", {
                            day: "2-digit",
                            month: "short"
                          })}{" "}
                        • {nextMatch.time} • {nextMatch.venue}
                      </div>
                      <span className="next-match-tag">
                        {nextMatch.home ? "Em casa" : "Fora de casa"}
                      </span>
                    </>
                  )}
                </div>
                <div className="hero-pitch-meters">
                  <div className="hero-pitch-meter">
                    Intensidade
                    <div className="hero-pitch-meter-bar">
                      <div
                        className="hero-pitch-meter-bar-fill"
                        style={{ width: "92%" }}
                      />
                    </div>
                  </div>
                  <div className="hero-pitch-meter">
                    Torcida
                    <div className="hero-pitch-meter-bar">
                      <div
                        className="hero-pitch-meter-bar-fill"
                        style={{ width: "98%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="scoreboard">
                  <div className="score-team">
                    <span>ASAF</span>
                    <span className="score-tag">Mandante</span>
                  </div>
                  <div className="score-center">
                    <span className="score-vs">vs</span>
                    <span className="score-time">{nextMatch.time}</span>
                  </div>
                  <div className="score-team" style={{ textAlign: "right" }}>
                    <span>{nextMatch.opponent}</span>
                    <span className="score-tag">{nextMatch.competition}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-bottom-strip">
              <div className="hero-bottom-tagline">
                <span />
                <span>Ginásio municipal Marcelo Mioso.</span>
              </div>
              <div className="hero-bottom-chips">
                <span className="chip">Clube de futsal</span>
                <span className="chip">Identidade local</span>
                <span className="chip">Torcida presente</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

