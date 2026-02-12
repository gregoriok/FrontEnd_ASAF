import { timeline, trophies, legends } from "../data/history";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

function History() {
  useRevealOnScroll();

  return (
    <div className="page-section fade-section">
      <div className="container history-page">
        <div className="section-header">
          <div>
            <div className="section-kicker">História e conquistas</div>
            <h1 className="section-title">A trajetória da ASAF</h1>
          </div>
          <p className="section-subtitle">
            Desde a fundação até os grandes títulos, entenda como a ASAF se tornou um dos clubes
            mais queridos da região.
          </p>
        </div>

        <section className="history-intro card-soft">
          <p>
            A ASAF nasceu do sonho de levar o nome da cidade para as quadras de futsal. Com
            trabalho voluntário, apoio da comunidade e muita paixão pelo esporte, o clube cresceu,
            formou atletas e encheu o ginásio em noites históricas.
          </p>
          <p>
            Hoje, a ASAF é referência em projeto esportivo e social, conectando crianças, jovens e
            famílias em torno do futsal. Cada jogo é mais do que um resultado: é a celebração de uma
            identidade construída junto à torcida.
          </p>
        </section>

        <section className="history-timeline">
          <h2>Linha do tempo</h2>
          <div className="timeline">
            {timeline.map((item) => (
              <article key={item.year} className="timeline-item card-soft">
                <div className="timeline-year">{item.year}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="history-trophies">
          <h2>Títulos conquistados</h2>
          <div className="grid grid-3">
            {trophies.map((trophy) => (
              <article key={trophy.id} className="card-soft trophy-card">
                <h3>{trophy.title}</h3>
                <p className="trophy-count">{trophy.count}x campeão</p>
                <p className="trophy-years">{trophy.years.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="history-legends">
          <h2>Jogadores históricos</h2>
          <div className="grid grid-2">
            {legends.map((legend) => (
              <article key={legend.id} className="card-soft legend-card">
                <h3>{legend.name}</h3>
                <p className="legend-role">{legend.role}</p>
                <p>{legend.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="history-gallery card-soft">
          <h2>Galeria histórica</h2>
          <p>
            Espaço reservado para uma galeria de fotos históricas da ASAF. No futuro, este bloco
            poderá ser alimentado por uma API de mídia ou painel administrativo do clube.
          </p>
        </section>
      </div>
    </div>
  );
}

export default History;

