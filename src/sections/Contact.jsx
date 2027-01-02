import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { siInstagram, siSnapchat, siYoutube } from "simple-icons";
import { email, youtube, instagram, snapchat } from "@/profile";
import { draftLinks } from "@/contact";

function ContactForm() {
  const [fields, setFields] = useState({ name: "", from: "", message: "" });
  const [notice, setNotice] = useState("");
  const links = draftLinks(fields);

  function edit(event) {
    const { name, value } = event.target;
    setFields(current => ({ ...current, [name]: value }));
    setNotice("");
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(links.body);
      setNotice("Message copied.");
    } catch {
      setNotice("Select the text in the message box to copy it manually.");
    }
  }

  return (
    <fieldset className="contact-form" aria-label="Write an email to Sumit" data-reveal="100">
      <label>Name<input name="name" value={fields.name} onChange={edit} autoComplete="name"
        placeholder="Your name" maxLength={90} /></label>
      <label>Email<input name="from" value={fields.from} onChange={edit} autoComplete="email"
        type="email" placeholder="you@example.com" maxLength={254} /></label>
      <div className="wide">
        <div className="message-label">
          <label htmlFor="message">Message</label>
          {fields.message.trim() && (
            <button type="button" className="text-link" onClick={copyMessage}>
              <Copy size={15} /> Copy message
            </button>
          )}
        </div>
        <textarea id="message" name="message" value={fields.message} onChange={edit}
          placeholder="Tell me about the role or project…" rows={4} maxLength={1500} />
        <p role="status">{notice}</p>
      </div>
      <div className="wide">
        <div className="contact-actions">
          <a className="btn btn-blue" href={links.gmail} target="_blank" rel="noopener noreferrer">
            Open Gmail <ArrowUpRight size={17} />
          </a>
          <a className="btn btn-outline" href={links.outlook} target="_blank" rel="noopener noreferrer">
            Open Outlook <ArrowUpRight size={17} />
          </a>
        </div>
        <p className="draft-note">Your draft opens in a new tab. Review it there and press <strong>Send</strong>.</p>
      </div>
    </fieldset>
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
            <Mail size={19} />
            <span>{email}</span>
            <button type="button" className="icon-button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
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
