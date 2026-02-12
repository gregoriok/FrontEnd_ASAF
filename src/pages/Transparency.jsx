import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const summary = {
  year: 2025,
  revenue: "R$ 420.000,00",
  expenses: "R$ 398.500,00",
  balance: "R$ 21.500,00"
};

const revenueItems = [
  { id: 1, label: "Patrocínios e apoios", value: "R$ 220.000,00" },
  { id: 2, label: "Bilheteria e eventos", value: "R$ 120.000,00" },
  { id: 3, label: "Mensalidades / projetos sociais", value: "R$ 80.000,00" }
];

const expenseItems = [
  { id: 1, label: "Folha de pagamento (atletas e comissão)", value: "R$ 210.000,00" },
  { id: 2, label: "Viagens, hospedagem e alimentação", value: "R$ 72.500,00" },
  { id: 3, label: "Manutenção do ginásio e estrutura", value: "R$ 58.000,00" },
  { id: 4, label: "Categorias de base e projetos sociais", value: "R$ 40.000,00" },
  { id: 5, label: "Materiais esportivos e médicos", value: "R$ 18.000,00" }
];

const documents = [
  {
    id: 1,
    title: "Prestação de contas anual 2024",
    type: "PDF",
    status: "Disponível em breve"
  },
  {
    id: 2,
    title: "Estatuto social da ASAF",
    type: "PDF",
    status: "Upload agendado"
  }
];

// Exemplo de estrutura que depois pode ser abastecida via API/admin
const monthlyStatements = [
  {
    id: 1,
    month: "Janeiro/2025",
    url: "#"
  },
  {
    id: 2,
    month: "Fevereiro/2025",
    url: "#"
  }
];

function Transparency() {
  useRevealOnScroll();

  return (
    <div className="page-section fade-section">
      <div className="container transparency-page">
        <div className="section-header">
          <div>
            <div className="section-kicker">Transparência</div>
            <h1 className="section-title">Prestação de contas com o torcedor</h1>
          </div>
          <p className="section-subtitle">
            Espaço dedicado à transparência financeira da ASAF. Aqui o torcedor acompanha receitas,
            despesas e documentos oficiais do clube.
          </p>
        </div>

        <section className="card-soft transparency-summary">
          <h2>Resumo financeiro {summary.year}</h2>
          <div className="transparency-summary-grid">
            <div>
              <span>Receitas</span>
              <strong>{summary.revenue}</strong>
            </div>
            <div>
              <span>Despesas</span>
              <strong>{summary.expenses}</strong>
            </div>
            <div>
              <span>Saldo aproximado</span>
              <strong>{summary.balance}</strong>
            </div>
          </div>
          <p>
            Os valores abaixo são demonstrativos e representam apenas um modelo de como o clube
            poderá publicar seus números. No futuro, estes dados podem vir diretamente de um
            sistema contábil via API.
          </p>
        </section>

        <section className="transparency-columns">
          <div className="card-soft transparency-column">
            <h2>Receitas</h2>
            <ul>
              {revenueItems.map((item) => (
                <li key={item.id}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-soft transparency-column">
            <h2>Despesas</h2>
            <ul>
              {expenseItems.map((item) => (
                <li key={item.id}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card-soft transparency-docs">
          <h2>Documentos públicos</h2>
          <p className="transparency-docs-note">
            Nesta área, o clube poderá disponibilizar arquivos de prestação de contas, atas e
            documentos oficiais para consulta da torcida e patrocinadores.
          </p>
          <div className="monthly-statements">
            <h3>Balancetes mensais (PDF)</h3>
            <p className="transparency-docs-note">
              A lista abaixo é apenas um exemplo. No ambiente de administração, os responsáveis
              poderão cadastrar mês a mês os links dos PDFs hospedados pelo clube ou por um sistema
              contábil.
            </p>
            <ul>
              {monthlyStatements.map((statement) => (
                <li key={statement.id}>
                  <a href={statement.url} target="_blank" rel="noreferrer">
                    {statement.month}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-3">
            {documents.map((doc) => (
              <article key={doc.id} className="transparency-doc-card">
                <h3>{doc.title}</h3>
                <p className="transparency-doc-meta">{doc.type}</p>
                <p className="transparency-doc-status">{doc.status}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Transparency;

