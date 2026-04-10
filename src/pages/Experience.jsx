import { Link, useParams } from 'react-router-dom'
import experiences from '../data/experiences.js'
import './Experience.css'

export default function Experience() {
  const { id } = useParams()
  const exp = experiences.find((e) => e.id === id)

  if (!exp) {
    return (
      <main className="exp">
        <Link to="/" className="exp__back">← Back</Link>
        <h1>Not found</h1>
        <p>No experience with id "{id}".</p>
      </main>
    )
  }

  return (
    <main className="exp">
      <Link to="/" className="exp__back">← Back to graph</Link>

      <header className="exp__header">
        <p className={`exp__type exp__type--${exp.type}`}>{exp.type}</p>
        <h1>{exp.name}</h1>
        <p className="exp__role">{exp.role}</p>
        <p className="exp__date">{exp.date}</p>
        {exp.link && (
          <a href={exp.link} target="_blank" rel="noreferrer" className="exp__link">
            {exp.link}
          </a>
        )}
      </header>

      <section className="exp__body">
        <ul>
          {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      </section>
    </main>
  )
}
