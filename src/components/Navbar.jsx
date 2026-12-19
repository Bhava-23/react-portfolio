import { useEffect, useState } from "react";
import { sections } from "../data";

export default function Navbar({ theme, toggleTheme }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((id) => { const el = document.getElementById(id); el && obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="nav">
      <a href="#home" className="logo">Bhavadharani.</a>
      <nav className={open ? "links open" : "links"}>
        {sections.map((s) => (
          <a key={s} href={`#${s}`} className={active === s ? "active" : ""} onClick={() => setOpen(false)}>{s}</a>
        ))}
      </nav>
      <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">{theme === "light" ? "🌙" : "☀️"}</button>
      <button className="icon-btn menu" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
    </header>
  );
}
