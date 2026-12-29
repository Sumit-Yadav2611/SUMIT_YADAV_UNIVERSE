import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { siInstagram, siSnapchat, siYoutube } from "simple-icons";
import { email, youtube, instagram, snapchat } from "@/profile";

const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const canSend = Boolean(service && template && publicKey);

function ContactForm() {
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name").trim();
    const from = data.get("email").trim();
    const message = data.get("message").trim();

    if (!name || !message) {
      setStatus("invalid");
      return;
    }
    if (!canSend) {
      const subject = encodeURIComponent("Portfolio enquiry from " + name);
      const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("draft");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(service, template, {
        from_name: name,
        from_email: from,
        message,
        to_name: "Sumit",
      }, { publicKey });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form data-reveal="100" onSubmit={submit} onInput={() => setStatus("idle")}>
      <fieldset disabled={sending}>
        <label>Name<input name="name" autoComplete="name" placeholder="Your name" maxLength={90} required /></label>
        <label>Email<input name="email" autoComplete="email" type="email" placeholder="you@example.com" required /></label>
        <label className="wide">Message
          <textarea name="message" placeholder="Tell me about the role or project…" rows={4} maxLength={1500} required />
        </label>
        <button className="btn btn-blue" type="submit">
          {canSend ? <>{sending ? "Sending…" : "Send message"} <Send size={17} /></> :
            <>Open email app <ArrowUpRight size={17} /></>}
        </button>
      </fieldset>
      <p role="status">
        {status === "sent" && "Thanks! Your message has been sent."}
        {status === "invalid" && "Please enter your name and a message."}
        {status === "draft" && "Send the draft in your email app. If it didn’t open, use the email address on this page."}
        {status === "failed" && <>Something went wrong. Your message is still here. Please <a href={`mailto:${email}`}>email me directly</a>.</>}
      </p>
    </form>
  );
}

export function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the address to copy it manually.");
    }
    setTimeout(() => setCopyStatus(""), 3000);
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="section wrap split">
        <div data-reveal="">
          <h2 id="contact-title">Get in touch<span>.</span></h2>
          <p className="body-copy">
            I’m looking for software engineering internships. If you’re hiring or
            want to talk about one of my projects, I’d love to hear from you.
          </p>
          <div className="address">
            <a href={`mailto:${email}`}><Mail size={19} />{email}</a>
            <button className="icon-button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
              {copyStatus === "Copied" ? <Check /> : <Copy />}
            </button>
          </div>
          <a className="phone" href="tel:+919889229587"><Phone size={18} />+91 98892 29587</a>
          <p role="status">{copyStatus}</p>
          <div className="social-links">
            <a href={youtube} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siYoutube.path} /></svg>
              YouTube
            </a>
            <a className="instagram" href={instagram} target="_blank" rel="noopener noreferrer"
              title="@sumitkrishna_s" aria-label="Instagram @sumitkrishna_s">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siInstagram.path} /></svg>
              Instagram
            </a>
            <a className="snapchat" href={snapchat} target="_blank" rel="noopener noreferrer"
              title="@sumit_krish1060" aria-label="Snapchat @sumit_krish1060">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siSnapchat.path} /></svg>
              Snapchat
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
