import { useState } from "react";
import { contact } from "../data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const change = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setSent(false); };

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) err.message = "Write at least 10 characters.";
    setErrors(err);
    if (Object.keys(err).length) return;
    window.location.href = `mailto:${contact.email}?subject=Message from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + "\n\n" + form.email)}`;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact">
      <h2 className="title">Contact</h2>
      <div className="contact-wrap">
        <div className="info">
          <p><strong>Email</strong><br />{contact.email}</p>
          <p><strong>Phone</strong><br />{contact.phone}</p>
          <p><strong>Location</strong><br />{contact.place}</p>
        </div>
        <form onSubmit={submit} noValidate>
          {["name", "email"].map((f) => (
            <label key={f}>{f[0].toUpperCase() + f.slice(1)}
              <input name={f} value={form[f]} onChange={change} />
              {errors[f] && <small>{errors[f]}</small>}
            </label>
          ))}
          <label>Message
            <textarea name="message" rows="4" value={form.message} onChange={change} />
            {errors.message && <small>{errors.message}</small>}
          </label>
          <button className="btn primary" type="submit">Send message</button>
          {sent && <p className="ok">Your email app opened with the message ready to send.</p>}
        </form>
      </div>
    </section>
  );
}
