import { Braces, Database, Globe, Wrench } from "lucide-react";
import {
  siC, siCplusplus, siPython, siHtml5, siJavascript, siReact, siNodedotjs, siExpress,
  siMongodb, siPostgresql, siMysql, siGit, siGithub, siLinux, siVercel,
} from "simple-icons";
import "./tech-stack.css";

const categories = [
  {
    name: "Programming Languages", symbol: Braces,
    tools: [
      { icon: siC, background: "#4052aa" },
      { icon: siCplusplus, background: "#00599c" },
      { icon: siPython, color: "#ffda56" },
      { name: "Java" },
    ],
  },
  {
    name: "Web Development", symbol: Globe,
    tools: [
      { icon: siHtml5, background: "#df501c" },
      { name: "CSS3", background: "#087bb9" },
      { icon: siJavascript, background: "#f7df1e", color: "#202333" },
      { icon: siReact, color: "#52d9ff" },
      { icon: siNodedotjs, color: "#8bd34b" },
      { icon: siExpress, name: "Express.js" },
    ],
  },
  {
    name: "Databases", symbol: Database,
    tools: [
      { icon: siMongodb, color: "#11c978", background: "#043933" },
      { icon: siPostgresql, color: "#9ad2ff" },
      { icon: siMysql, color: "#e3f2ff" },
    ],
  },
  {
    name: "Tools & Platforms", symbol: Wrench,
    tools: [
      { icon: siGit, background: "#ed4033" },
      { icon: siGithub },
      { name: "VS Code" },
      { icon: siLinux, color: "#ffcc37" },
      { icon: siVercel },
    ],
  },
];

function ToolMark({ icon, name }) {
  if (name === "VS Code") return (
    <>
      <path fill="#0877bc" d="M.7 8.1 4 5.5 17.4 15.8 17.4 23Z" />
      <path fill="#1398df" d="M.7 16.1 4 18.7 17.4 8.5 17.4 1Z" />
      <path fill="#36b3f7" d="M17.4 1 23 3.4V20.6L17.4 23Z" />
    </>
  );
  if (name === "CSS3") return (
    <>
      <path d="M1.5 0h21l-1.9 21.6L12 24l-8.6-2.4Z" />
      <path fill="#087bb9" d="M5.6 4.3h12.9l-1.1 13.5-5.4 1.6-5.4-1.6-.4-3.7H9l.2 1.6 2.8.8 2.9-.8.3-3H6.1L6 10h9.4l.2-3H5.8Z" />
    </>
  );
  if (name === "Java") return (
    <>
      <path fill="#ff9734" d="M14.2 0c2.1 5-9.4 6.3-3.4 11.7C1.5 6 13.1 4.5 14.2 0Zm4.5 4.6c-7.3 3.8-2.2 6.8-6.1 8 2.2-2.2-6-4.7 6.1-8Z" />
      <path d="M7 11.7c-3.7.9-4.4 2.1 4 2.1 3 0 5.4-.5 6.4-1.1M7 15.4c-2.2 1.4 2.9 2 8.1.8M8.3 18.4c-1.7 1.2 3 1.7 6.1.6M5 20.4c-8 2.1 6.4 4.1 14.9 1.1M18.9 13.5c4.4-1.5 3.9 4-1.5 5.3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </>
  );
  if (icon === siPython) return (
    <>
      <path d={icon.path} />
      <path d={icon.path} fill="#499ada"
        style={{ clipPath: "polygon(0 0, 75% 0, 75% 34%, 72% 43%, 65% 49%, 36% 50%, 29% 54%, 25% 63%, 25% 76%, 0 76%)" }} />
    </>
  );
  return <path d={icon.path} />;
}

export function TechStack() {
  return (
    <div className="tech-groups">
      {categories.map((category) => {
        const { name, symbol: CategoryIcon, tools } = category;
        return (
          <div key={name} className="tech-group">
            <h3><CategoryIcon size={21} aria-hidden="true" />{name}</h3>
            <ul>
              {tools.map(({ icon, name = icon.title, background, color }, index) => (
                <li key={name} style={{ animationDelay: index * 45 + "ms" }}>
                  <span className="tech-icon" style={{ backgroundColor: background, color }}>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <ToolMark icon={icon} name={name} />
                    </svg>
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
