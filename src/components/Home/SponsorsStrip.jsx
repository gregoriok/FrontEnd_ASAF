function SponsorsStrip() {
  const sponsors = ["Patrocinador Master", "Supermercado Cidade", "Clínica do Esporte", "Academia Performance"];

  return (
    <section className="page-section fade-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Parceiros oficiais</div>
            <h2 className="section-title">Quem joga junto com a ASAF</h2>
          </div>
        </div>
        <div className="sponsors-strip">
          {sponsors.map((name) => (
            <div key={name} className="sponsor-pill">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SponsorsStrip;

