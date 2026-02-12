import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

function Store() {
  useRevealOnScroll();

  return (
    <div className="page-section fade-section">
      <div className="container card-soft store-page">
        <h1 className="section-title">Loja oficial ASAF</h1>
        <p className="section-subtitle">
          Espaço reservado para a futura loja online do clube.
        </p>
        <div className="store-placeholder-grid">
          <div className="store-placeholder-card">
            <h2>Camisas oficiais</h2>
            <p>Modelos titular, reserva e edição especial para a torcida.</p>
          </div>
          <div className="store-placeholder-card">
            <h2>Linha casual</h2>
            <p>Bonés, agasalhos, camisetas e acessórios com a identidade da ASAF.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Store;

