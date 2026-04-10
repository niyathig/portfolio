import { useNavigate } from 'react-router-dom'
import experiences from '../data/experiences.js'
import './NodeGraph.css'

// Layout the peripheral nodes evenly around the center node on an ellipse.
// We use percentage-based positioning so it scales with the viewport.
function getNodePosition(index, total) {
  // Start at the top (-90deg) and go clockwise.
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2
  // Radius as a % of the container (x larger than y so it feels roomy on wide screens).
  const rx = 38
  const ry = 36
  const x = 50 + rx * Math.cos(angle)
  const y = 50 + ry * Math.sin(angle)
  return { x, y, angle }
}

export default function NodeGraph() {
  const navigate = useNavigate()
  const total = experiences.length

  return (
    <div className="graph">
      {/* SVG layer for the connecting lines between the center and each node */}
      <svg className="graph__lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {experiences.map((exp, i) => {
          const { x, y } = getNodePosition(i, total)
          return (
            <line
              key={exp.id}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              className="graph__line"
            />
          )
        })}
      </svg>

      {/* Center node — profile photo */}
      <div className="graph__center" aria-label="Niyathi Gorantla">
        <div className="graph__center-inner">
          <img
            src="/profile.jpg"
            alt="Niyathi Gorantla"
            onError={(e) => {
              // Graceful fallback if profile.jpg is missing — show initials.
              e.currentTarget.style.display = 'none'
              e.currentTarget.parentElement.classList.add('graph__center-inner--fallback')
            }}
          />
          <span className="graph__center-initials">NG</span>
        </div>
        <div className="graph__center-label">
          <strong>Niyathi Gorantla</strong>
          <span>Duke CS · Linguistics</span>
        </div>
      </div>

      {/* Peripheral nodes */}
      {experiences.map((exp, i) => {
        const { x, y } = getNodePosition(i, total)
        return (
          <button
            key={exp.id}
            className={`graph__node graph__node--${exp.type}`}
            style={{ left: `${x}%`, top: `${y}%` }}
            onClick={() => navigate(`/experience/${exp.id}`)}
            aria-label={`${exp.name} — ${exp.role}`}
          >
            <span className="graph__node-name">{exp.name}</span>
            <span className="graph__node-role">{exp.role}</span>
          </button>
        )
      })}
    </div>
  )
}
