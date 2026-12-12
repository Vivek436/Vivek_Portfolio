import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiSend, FiCheck, FiAlertCircle } from "react-icons/fi";
import { profile } from "../data";

// Free key from https://web3forms.com (enter your email → key arrives by mail)..
// Put it in a .env file as VITE_WEB3FORMS_KEY=... and in Vercel → Settings →
// Environment Variables. Without a key the form falls back to opening the
// visitor's mail app with everything pre-filled.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const initial = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.botcheck.checked) return; // honeypot — bots tick hidden boxes

    if (!ACCESS_KEY) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio enquiry from ${values.name}`,
          from_name: "Portfolio contact form",
          ...values,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("sent");
      setValues(initial);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="contact-form__row">
        <label className="field">
          <span>Your name</span>
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            value={values.name}
            onChange={onChange}
            placeholder="Jane Doe"
          />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={onChange}
            placeholder="jane@company.com"
          />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea
          name="message"
          required
          rows={4}
          maxLength={2000}
          value={values.message}
          onChange={onChange}
          placeholder="Tell me about the role, project or idea…"
        />
      </label>
      <input
        type="checkbox"
        name="botcheck"
        className="sr-only"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="contact-form__footer">
        <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"} <FiSend />
        </button>
        <AnimatePresence mode="wait">
          {status === "sent" && (
            <motion.p
              key="sent"
              className="contact-form__note is-ok"
              role="status"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <FiCheck /> Thanks! I'll get back to you soon.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              key="err"
              className="contact-form__note is-err"
              role="alert"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <FiAlertCircle /> Couldn't send — please email me at {profile.email}.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
