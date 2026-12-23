import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { skills, education, certs } from "./data";

export default function App() {
  const [theme, setTheme] = useState(
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  );
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  useEffect(() => {
    const els = document.querySelectorAll("main section:not(.hero), .card, .timeline li, .glance");
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("in");
      obs.unobserve(el);
      setTimeout(() => { el.classList.remove("reveal", "in"); el.style.transitionDelay = ""; }, 1200);
    }), { threshold: 0.12 });
    els.forEach((el, i) => { el.classList.add("reveal"); el.style.transitionDelay = `${(i % 4) * 80}ms`; obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Navbar theme={theme} toggleTheme={() => setTheme(theme === "light" ? "dark" : "light")} />
      <main>
        <Hero />

        <section id="about">
          <h2 className="title">About</h2>
          <p className="about">
            I'm a final-year Electronics and Communication Engineering student at Velammal College of Engineering
            and Technology, Madurai. My work spans embedded and sensor-based systems as well as software, from Arduino
            projects and MATLAB simulations to Java, Spring Boot and React applications.
          </p>
          <p className="about">
            I like understanding how a system works from end to end, and I'm comfortable picking up new tools as the
            problem requires. I'm looking for opportunities where I can contribute, keep learning and grow with a team.
          </p>
        </section>

        <section id="skills">
          <h2 className="title">Skills</h2>
          <div className="grid">
            {skills.map((s) => (
              <div key={s.name} className="card skill">
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <Projects />

        <section id="education">
          <h2 className="title">Education</h2>
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.place}</p>
                <p className="muted">{e.years}{e.note && ` · ${e.note}`}</p>
              </li>
            ))}
          </ol>
          <h3 className="sub">Certifications and activities</h3>
          <div className="tags big">{certs.map((c) => <span key={c}>{c}</span>)}</div>
        </section>

        <Contact />
      </main>
      <footer>© 2026 Bhavadharani P</footer>
    </>
  );
}
