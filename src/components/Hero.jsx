import { useEffect, useState } from "react";

const roles = ["ECE student", "Java programmer", "Spring Boot developer", "React front-end developer"];

function useTyping() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = roles[i];
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1100);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDel(false); setI((i + 1) % roles.length); }
      }
    }, del ? 40 : 90);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return text;
}

const core = ["Embedded systems", "Arduino and sensors", "IoT", "MATLAB simulation"];
const software = ["Java", "Spring Boot", "SQL", "React"];

export default function Hero() {
  const role = useTyping();
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="hello">Hello, I'm</p>
        <h1>Bhavadharani&nbsp;P</h1>
        <h2>{role}<span className="cursor">|</span></h2>
        <p className="lead">
          Electronics and Communication Engineering student with hands-on experience across
          embedded systems and software development.
        </p>
        <div className="btns">
          <a className="btn primary" href={`${import.meta.env.BASE_URL}resume.pdf`} download>Download resume</a>
          <a className="btn" href="#contact">Contact me</a>
        </div>
      </div>

      <div className="hero-side">
        <img src={`${import.meta.env.BASE_URL}profile.jpeg`} alt="Bhavadharani P" className="avatar" onError={(e) => (e.currentTarget.style.display = "none")} />
        <div className="glance">
          <h3>At a glance</h3>
          <dl>
            <dt>Education</dt>
            <dd>B.E. ECE, Velammal College of Engineering and Technology<br /><span className="muted">2023 – 2027 · CGPA 8.70</span></dd>
            <dt>Core</dt>
            <dd><div className="tags">{core.map((c) => <span key={c}>{c}</span>)}</div></dd>
            <dt>Software</dt>
            <dd><div className="tags">{software.map((c) => <span key={c}>{c}</span>)}</div></dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
