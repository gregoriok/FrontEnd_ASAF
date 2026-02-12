function PlayerModal({ player, onClose }) {
  if (!player) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <div className="modal-avatar">
            <span className="player-number">{player.number}</span>
          </div>
          <div>
            <h2>{player.name}</h2>
            <p className="modal-position">
              {player.position} • {player.role}
            </p>
          </div>
        </header>
        <section className="modal-body">
          <p className="modal-bio">{player.bio}</p>
          {player.stats && (
            <div className="modal-stats">
              {player.stats.games && (
                <div>
                  <span>Jogos</span>
                  <strong>{player.stats.games}</strong>
                </div>
              )}
              {player.stats.goals && (
                <div>
                  <span>Gols</span>
                  <strong>{player.stats.goals}</strong>
                </div>
              )}
              {player.stats.assists && (
                <div>
                  <span>Assistências</span>
                  <strong>{player.stats.assists}</strong>
                </div>
              )}
              {player.stats.cleanSheets && (
                <div>
                  <span>Jogos sem sofrer gols</span>
                  <strong>{player.stats.cleanSheets}</strong>
                </div>
              )}
              {player.stats.titles && (
                <div>
                  <span>Títulos</span>
                  <strong>{player.stats.titles}</strong>
                </div>
              )}
            </div>
          )}
        </section>
        <footer className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Fechar
          </button>
        </footer>
      </div>
    </div>
  );
}

export default PlayerModal;

