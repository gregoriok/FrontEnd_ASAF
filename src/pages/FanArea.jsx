import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

function FanArea() {
  useRevealOnScroll();

  return (
    <div className="page-section fade-section">
      <div className="container card-soft fan-area">
        <h1 className="section-title">Área do torcedor</h1>
        <p className="section-subtitle">
          Em breve, uma área exclusiva para quem vive a ASAF de perto.
        </p>
        <ul className="fan-area-list">
          <li>Cadastro de torcedor oficial</li>
          <li>Clube de vantagens e descontos em ingressos e produtos</li>
          <li>Check-in em jogos e ranking de presença</li>
          <li>Conteúdos exclusivos de bastidores</li>
        </ul>
        <p>
          A estrutura do site já está preparada para receber um módulo de autenticação e integração
          com API, permitindo login, gestão de perfil e muito mais.
        </p>
      </div>
    </div>
  );
}

export default FanArea;

