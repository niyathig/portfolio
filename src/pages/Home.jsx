import NodeGraph from '../components/NodeGraph.jsx'
import './Home.css'

export default function Home() {
  return (
    <main className="home">
      <header className="home__header">
        <div className="home__brand">NG</div>
        <nav className="home__nav">
          <a href="mailto:niyathi.gorantla@duke.edu">Email</a>
          <a href="https://linkedin.com/in/niyathigorantla" target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
      </header>

      <section className="home__hero">
        <p className="home__eyebrow">Portfolio</p>
        <h1>Niyathi Gorantla</h1>
        <p className="home__sub">
          Duke CS + Linguistics · building things with data, AI, and a lot of curiosity.
          Click a node to explore.
        </p>
      </section>

      <NodeGraph />

      <footer className="home__footer">
        <span>Matthews, NC · Durham, NC</span>
        <span>niyathi.gorantla@duke.edu</span>
      </footer>
    </main>
  )
}
