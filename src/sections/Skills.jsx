import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  siCplusplus, siJavascript, siTypescript, siPython, siOpenjdk, siReact, siNextdotjs, siTailwindcss,
  siVite, siNodedotjs, siFastapi, siPostgresql, siMongodb, siSqlite, siExpress, siGooglegemini,
  siPandas, siScikitlearn, siCloudflare, siJupyter, siNumpy,
} from "simple-icons";
import { SectionTitle } from "@/Components/SectionTitle";
import { TechStack } from "./TechStack";
import { github } from "@/profile";

const groups = [
  { name: "Tech Stack" },
  {
    name: "Languages",
    items: [siCplusplus, siJavascript, siPython, siTypescript, siOpenjdk],
    example: "I use C++ for algorithm practice and Python for recommendation models and web APIs.",
    link: "Codeforces solutions",
    repo: "Codeforces-Coding",
  },
  {
    name: "Frontend",
    items: [siReact, siNextdotjs, siTailwindcss, siVite],
    example: "I built JobBuddy’s job search and application tracker in Next.js with TypeScript and Tailwind CSS.",
    link: "JobBuddy AI",
    repo: "JobBuddy-AI",
  },
  {
    name: "Backend & data",
    items: [siNodedotjs, siExpress, siFastapi, siPostgresql, siMongodb, siSqlite],
    example: "In SumoChat, I used Express and MongoDB to store separate conversation histories for signed-in users.",
    link: "SumoChat AI",
    repo: "SumoChat-AI",
  },
  {
    name: "AI & ML",
    items: [siScikitlearn, siPandas, siNumpy, siGooglegemini, siCloudflare, siJupyter],
    example: "I used scikit-learn to compare movie tags for CineMatch. Gemini helps viewers search by mood or genre.",
    link: "CineMatch AI",
    repo: "AI-Movie-Recommender-Streamlit",
  },
];

export function Skills() {
  const [active, setActive] = useState(groups[0]);
  return (
    <section id="skills" className="wrap section" aria-labelledby="skills-title">
      <SectionTitle id="skills-title">Skills</SectionTitle>
      <div className="section-heading" data-reveal="">
        <div role="group" aria-label="Skill categories" className="categories">
          {groups.map((group) => (
            <button key={group.name} aria-pressed={group === active}
              aria-controls="skill-panel" onClick={() => setActive(group)}>
              {group.name}
            </button>
          ))}
        </div>
      </div>
      <div id="skill-panel" aria-live="polite" aria-atomic="true" data-reveal="80">
        {!active.items ? <TechStack /> : (
          <div className="skill-panel" key={active.name}>
            <ul>
              {active.items.map((icon, index) => (
                <li key={icon.slug} style={{ animationDelay: index * 40 + "ms" }}>
                  <svg data-icon={icon.slug} viewBox="0 0 24 24" aria-hidden="true" fill={"#" + icon.hex}>
                    <path d={icon.path} />
                  </svg>
                  {icon === siOpenjdk ? "Java" : icon.title}
                </li>
              ))}
            </ul>
            <div className="example">
              <p>{active.example}</p>
              <a className="text-link" href={github + "/" + active.repo} target="_blank" rel="noopener noreferrer">
                {active.link} <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
