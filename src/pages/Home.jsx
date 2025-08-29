import { useNavigate } from 'react-router-dom'
import './home.css'

const templates = [
  { id: 'blank', name: 'Quadro em branco', description: 'Comece do zero', gradient: 'linear-gradient(135deg,#6366f1,#22d3ee)' },
  { id: 'kanban-basic', name: 'Kanban básico', description: 'A Fazer / Fazendo / Feito', gradient: 'linear-gradient(135deg,#22c55e,#16a34a)' },
  { id: 'team-org', name: 'Organização de equipe', description: 'Backlog / Sprint / Revisão', gradient: 'linear-gradient(135deg,#f97316,#f43f5e)' },
]

export default function Home() {
  const navigate = useNavigate()

  function handleSelectTemplate(templateId) {
    navigate(`/board?template=${templateId}`)
  }

  return (
    <div className="home">
      <header className="home-header">
        <div className="brand">Clone Projeto Treelo</div>
        <button className="new-board" onClick={() => handleSelectTemplate('blank')}>Criar quadro</button>
      </header>

      <section className="hero">
        <div className="container">
          <h1>Organize suas tarefas com estilo</h1>
          <p>Escolha um template para começar rapidamente ou crie um quadro do zero.</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => handleSelectTemplate('blank')}>Quadro em branco</button>
            <button className="btn ghost" onClick={() => handleSelectTemplate('kanban-basic')}>Kanban básico</button>
          </div>
        </div>
      </section>

      <div className="home-content container">
        <h2>Templates mais populares</h2>
        <div className="templates-grid">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              className="template-card"
              onClick={() => handleSelectTemplate(tpl.id)}
              style={{ background: tpl.gradient }}
            >
              <div className="template-title">{tpl.name}</div>
              <div className="template-desc">{tpl.description}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}


