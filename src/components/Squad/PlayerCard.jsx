function PlayerCard({ player, onClick }) {
  return (
    <button className="player-card card-soft" onClick={() => onClick(player)}>
      <div className="player-avatar">
        <span className="player-number">{player.number}</span>
      </div>
      <div className="player-info">
        <h3>{player.name}</h3>
        <span className="player-position">{player.position}</span>
      </div>
    </button>
  );
}

export default PlayerCard;

