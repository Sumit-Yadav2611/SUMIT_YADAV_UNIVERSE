import { ArrowDown, Linkedin, Mail, MapPin, Pause, Play } from "lucide-react";
import {
  siCplusplus, siGithub, siLeetcode, siMongodb, siNodedotjs, siFastapi,
  siPostgresql, siPython, siReact, siTypescript, siTailwindcss, siGit,
} from "simple-icons";
import { Portrait } from "@/Components/Portrait";
import { Sky } from "@/Components/Sky";
import { github, leetcode, linkedin } from "@/profile";
import "./hero.css";

const stack = [
  [siReact, "#09afd6"],
  [siNodedotjs, "#50a245"],
  [siPython, "#3572a5"],
  [siMongodb, "#08934d"],
  [siPostgresql, "#3c6b95"],
  [siCplusplus, "#1267af"],
  [siTypescript, "#2674c0"],
  [siTailwindcss, "#009cc4"],
  [siFastapi, "#008a80"],
  [siGit, "#dd472e"],
];

function Brand({ icon, color }) {
  return (
    <svg fill={color ?? "currentColor"} viewBox="0 0 24 24" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

function TechStrip({ motion, toggleMotion }) {
  const label = motion ? "Pause animations" : "Play animations";
  return (
    <div className="stack wrap">
      <a className="stack-label" href="#skills">Tech stack <ArrowDown size={14} /></a>
      <div className="ticker" role="region" aria-label="Technologies" tabIndex={motion ? undefined : 0}>
        <div className="belt">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {stack.map(([icon, color]) => (
                <li key={icon.slug}><Brand icon={icon} color={color} />{icon.title}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button className="icon-button motion" onClick={toggleMotion} title={label} aria-label={label}>
        {motion ? <Pause /> : <Play />}
      </button>
    </div>
  );
}

export function Hero({ motion, toggleMotion }) {
  return (
    <section id="home" aria-label="Introduction">
      <div className="horizon">
        <Sky motion={motion} />
        <div className="hero wrap">
          <div className="intro">
            <div className="availability">Open to internships</div>
            <h1>Sumit <span>Yadav.</span></h1>
            <div className="role">
              <span className="sr-only">Full-Stack Developer</span>
              <div aria-hidden="true" className="role-roll">
                <span>Full-Stack Developer</span>
                <span>AI App Developer</span>
                <span>Problem Solver</span>
                <span>Full-Stack Developer</span>
              </div>
            </div>
            <p className="intro-copy">
              I’m a Computer Science student at <strong>NIT Patna</strong>. I build
              web apps, AI tools, and real-time systems with React, Node.js, and Python.
            </p>
            <div className="hero-actions">
              <a className="btn btn-blue" href="#projects">View projects <ArrowDown size={18} /></a>
              <a className="btn btn-outline" href="#contact"><Mail size={18} /> Get in touch</a>
            </div>
            <div className="profiles">
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                <Brand icon={siGithub} />
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <Linkedin />
              </a>
              <a href={leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" title="LeetCode">
                <Brand icon={siLeetcode} />
              </a>
              <span><MapPin size={17} /> Patna, India</span>
            </div>
          </div>
          <div className="scene">
            <Portrait />
            <div className="satellites" aria-hidden="true">
              <div className="satellite react"><Brand icon={siReact} /></div>
              <div className="satellite cpp"><Brand icon={siCplusplus} /></div>
              <div className="satellite node"><Brand icon={siNodedotjs} /></div>
            </div>
          </div>
        </div>
      </div>
      <TechStrip motion={motion} toggleMotion={toggleMotion} />
    </section>
  );
}
