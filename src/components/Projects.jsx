import { useState } from "react";
import { projects } from "../data";

const filters = ["All", ...new Set(projects.map((p) => p.type))];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const list = filter === "All" ? projects : projects.filter((p) => p.type === filter);

  return (
    <section id="projects">
      <h2 className="title">Projects</h2>
      <div className="filters">
        {filters.map((f) => (
          <button key={f} className={f === filter ? "chip on" : "chip"} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="grid">
        {list.map((p) => (
          <button key={p.title} className="card project" onClick={() => setSelected(p)}>
            <h3>{p.title}</h3>
            <p>{p.short}</p>
            <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)} aria-label="Close">✕</button>
            <h3>{selected.title}</h3>
            <p>{selected.long}</p>
            <div className="tags">{selected.tags.map((t) => <span key={t}>{t}</span>)}</div>
            {selected.link && <a className="btn primary" href={selected.link} target="_blank" rel="noreferrer">View project</a>}
          </div>
        </div>
      )}
    </section>
  );
}
