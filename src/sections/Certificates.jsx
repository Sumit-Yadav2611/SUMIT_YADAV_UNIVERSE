import { ArrowUpRight, BrainCircuit, CodeXml, Sparkles, Terminal } from "lucide-react";
import "./certificates.css";

const certificates = [
  {
    title: "Generative AI Essentials",
    issuer: "TCS iON Career Edge",
    date: "2026-08",
    url: "https://drive.google.com/file/d/1gCaMT7eGdiHhEgwXBgrvuCUs6YwZypGX/view",
    icon: Sparkles,
    color: "purple",
    signIn: true,
  },
  {
    title: "The Joy of Computing using Python",
    issuer: "NPTEL",
    date: "2026-04",
    url: "https://drive.google.com/file/d/1-noaaJ8k2SaaHBmD6_oAkcwF-IXjQ2GX/view",
    icon: Terminal,
    color: "blue",
    signIn: true,
  },
  {
    title: "Data Structures and Algorithms (DSA)",
    issuer: "Udemy",
    date: "2026-02",
    url: "https://www.udemy.com/certificate/UC-af96577f-7e5c-4bf1-a8c8-32ccea579a5b/",
    icon: CodeXml,
    color: "green",
  },
  {
    title: "Artificial Intelligence Program",
    issuer: "1Stop",
    date: "2025-09",
    url: "https://drive.google.com/file/d/1_bbopmjUiBiQnWWaGIqk527e9ovnV3vb/view?usp=sharing",
    icon: BrainCircuit,
    color: "orange",
    participation: true,
  },
];

const monthYear = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

export function Certificates() {
  return (
    <section className="wrap section certificates" id="certificates" aria-labelledby="certificates-title">
      <h2 id="certificates-title" data-reveal="">Certificates<span>.</span></h2>
      <ul className="certificate-grid">
        {certificates.map((cert, i) => (
          <li key={cert.url} data-reveal={i * 70}>
            <a className="certificate" href={cert.url} target="_blank" rel="noopener noreferrer">
              <span className={`credential-icon ${cert.color}`}><cert.icon aria-hidden="true" /></span>
              <div>
                <div className="issuer">{cert.issuer}
                  <time dateTime={cert.date}>{monthYear.format(new Date(cert.date))}</time>
                </div>
                <h3>{cert.title}</h3>
                <div className="credential-action">
                  <span>View {cert.participation && "participation "}certificate <ArrowUpRight size={16} /></span>
                  {cert.signIn && <small>Google sign-in may be required</small>}
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
