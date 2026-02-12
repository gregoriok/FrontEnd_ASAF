import { useState } from "react";
import { players, staff } from "../data/players";
import PlayerCard from "../components/Squad/PlayerCard";
import PlayerModal from "../components/Squad/PlayerModal";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const rolesOrder = ["Goleiro", "Fixo", "Ala", "Pivô"];

function groupPlayers() {
  const groups = {
    Goleiros: [],
    Fixos: [],
    Alas: [],
    "Pivôs": []
  };

  players.forEach((player) => {
    if (player.role === "Goleiro") groups.Goleiros.push(player);
    else if (player.role === "Fixo") groups.Fixos.push(player);
    else if (player.role === "Ala") groups.Alas.push(player);
    else if (player.role === "Pivô") groups["Pivôs"].push(player);
  });

  return groups;
}

function Squad() {
  useRevealOnScroll();
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const groups = groupPlayers();

  return (
    <div className="page-section fade-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Elenco principal</div>
            <h1 className="section-title">Quem veste a camisa da ASAF</h1>
          </div>
          <p className="section-subtitle">
            Jogadores e comissão técnica que representam o clube dentro e fora de quadra.
          </p>
        </div>

        {Object.entries(groups).map(([groupName, groupPlayers]) =>
          groupPlayers.length ? (
            <section key={groupName} className="squad-group">
              <h2 className="squad-group-title">{groupName}</h2>
              <div className="grid grid-3">
                {groupPlayers.map((p) => (
                  <PlayerCard key={p.id} player={p} onClick={setSelectedPlayer} />
                ))}
              </div>
            </section>
          ) : null
        )}

        <section className="squad-group">
          <h2 className="squad-group-title">Comissão técnica</h2>
          <div className="grid grid-2">
            {staff.map((member) => (
              <article key={member.id} className="card-soft staff-card">
                <h3>{member.name}</h3>
                <p className="staff-role">{member.role}</p>
                <p className="staff-bio">{member.bio}</p>
              </article>
            ))}
          </div>
        </section>

        <PlayerModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />
      </div>
    </div>
  );
}

export default Squad;

