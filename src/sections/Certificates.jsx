import { ArrowUpRight, Award, CalendarDays, LockKeyhole, Sparkles, Terminal } from "lucide-react";
import { SectionTitle } from "@/Components/SectionTitle";
import "./certificates.css";

const certificates = [
  {
    title: "Social Networks",
    issuer: "NPTEL · IIT Madras",
    date: "2026-10",
    period: "Jul – Oct 2026",
    distinction: "Elite · Top 1%",
    score: "97%",
    url: "/credentials/Social_Networks_Certificate.pdf",
    image: "/credentials/social-networks.jpg",
  },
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
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy",
    date: "2026-08",
    url: "https://www.udemy.com/certificate/UC-af96577f-7e5c-4bf1-a8c8-32ccea579a5b/",
    image: "/credentials/udemy.jpg",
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
    title: "Artificial Intelligence Program",
    issuer: "1Stop",
    date: "2025-09",
    url: "https://drive.google.com/file/d/1_bbopmjUiBiQnWWaGIqk527e9ovnV3vb/view?usp=sharing",
    image: "/credentials/1stop.png",
    participation: true,
  },
];

const monthYear = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

function CredentialCover({ cert }) {
  if (cert.image) return <img src={cert.image} alt="" loading="lazy" />;
  return (
    <div className={`course-cover ${cert.color}`} aria-hidden="true">
      <div className="course-orbit" />
      <cert.icon />
      <strong>{cert.issuer}</strong>
    </div>
  );
}

export function Certificates() {
  return (
    <section className="wrap section certificates" id="certificates" aria-labelledby="certificates-title">
      <SectionTitle id="certificates-title">Certifications</SectionTitle>
      <ul className="certificate-grid">
        {certificates.map((cert, i) => (
          <li key={cert.url} className={cert.distinction ? "featured-certificate" : undefined} data-reveal={i * 70}>
            <a className="certificate panel" href={cert.url} target="_blank" rel="noopener noreferrer">
              <div className="credential-cover"><CredentialCover cert={cert} /></div>
              <div className="credential-desc">
                <div className="issuer">{cert.issuer}
                  <time dateTime={cert.date}><CalendarDays size={14} />{cert.period ?? monthYear.format(new Date(cert.date))}</time>
                </div>
                <h3>{cert.title}</h3>
                {cert.distinction && (
                  <div className="credential-result">
                    <strong>{cert.score}</strong>
                    <span><Award size={20} aria-hidden="true" />{cert.distinction}</span>
                  </div>
                )}
                {cert.signIn && <small><LockKeyhole size={13} /> Google sign-in may be required</small>}
                <div className="credential-action">
                  View {cert.participation && "participation "}certificate{cert.url.endsWith(".pdf") && " (PDF)"} <ArrowUpRight size={16} />
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
