import { ArrowUpRight, CalendarDays, GraduationCap, School, BookOpen, Trophy, Medal, Check } from "lucide-react";
import { siGithub, siLeetcode, siCodeforces, siGeeksforgeeks, siCodechef } from "simple-icons";
import { github, leetcode, codeforces, codechef, geeksforgeeks } from "@/profile";
import { SectionTitle } from "@/Components/SectionTitle";
import "./background.css";

const education = [
  {
    title: "B.Tech in Computer Science and Engineering",
    school: "National Institute of Technology Patna",
    period: "2024 – 2028 (expected)",
    result: "7.14 / 10",
    metric: "CGPA · Dec 2025",
    detail: "Coursework includes operating systems, databases, computer networks, and machine learning.",
    icon: GraduationCap,
  },
  {
    title: "Senior Secondary · Class XII",
    school: "Pt. Ram Awadh Inter College",
    period: "March 2023",
    result: "95%",
    metric: "Final score",
    icon: School,
  },
  {
    title: "Secondary · Class X",
    school: "Pt. Ram Awadh Inter College",
    period: "March 2021",
    result: "87.6%",
    metric: "Final score",
    icon: BookOpen,
  },
];

export function Education() {
  return (
    <section id="education" className="band" aria-labelledby="education-title">
      <div className="section wrap">
        <SectionTitle id="education-title">Education</SectionTitle>
        <ol className="academic timeline" data-track="">
          {education.map((entry) => {
            const {title, school, period, result, metric, detail, icon: Icon} = entry;
            return (
              <li key={title}>
                <span className="stop"><Icon aria-hidden="true" /></span>
                <div className="academic-card panel" data-reveal="" data-side="1">
                  <div>
                    <div className="period"><CalendarDays size={16} />{period}</div>
                    <h3>{title}</h3>
                    <p>{school}</p>
                    {detail && <p className="coursework">{detail}</p>}
                  </div>
                  <div className="score">
                    <strong>{result}</strong>
                    <small>{metric}</small>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const milestones = [
  {
    name: "LeetCode", title: "Problems solved", value: "480+", icon: Trophy,
    details: ["Reached a contest rating of 1,478.", "Maintained a 75-day problem-solving streak."],
  },
  {
    name: "JEE Main 2024", title: "All India Rank", value: "21,626", icon: Medal,
    details: ["Scored in the 98.76th percentile.", "Joined the Computer Science and Engineering program at NIT Patna."],
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="section wrap" aria-labelledby="achievements-title">
      <SectionTitle id="achievements-title">Achievements</SectionTitle>
      <ul className="honors">
        {milestones.map((entry, i) => {
          const {name, title, value, details, icon: Icon} = entry;
          return (
            <li key={name} className="honor panel" data-reveal={i * 90} data-side={i ? 1 : -1}>
              <h3><Icon aria-hidden="true" /> {name}</h3>
              <div className="result"><strong>{value}</strong> {title}</div>
              <ul>
                {details.map((text) => <li key={text}><Check size={17} aria-hidden="true" />{text}</li>)}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const profiles = [
  { name: "LeetCode", icon: siLeetcode, url: leetcode, accent: "#ee9d0b" },
  { name: "Codeforces", icon: siCodeforces, url: codeforces, accent: "#269bdf" },
  { name: "CodeChef", icon: siCodechef, url: codechef, accent: "#bb8459" },
  { name: "GeeksforGeeks", icon: siGeeksforgeeks, url: geeksforgeeks, accent: "#28ae70" },
  { name: "GitHub", icon: siGithub, url: github, accent: "#9973f6" },
];

export function CodingProfiles() {
  return (
    <section id="coding-profiles" className="band" aria-labelledby="profiles-title">
      <div className="section wrap">
        <SectionTitle id="profiles-title">Coding Profiles</SectionTitle>
        <ul className="platforms">
          {profiles.map(({name, icon, url, accent}, i) => (
            <li key={name} style={{ "--accent": accent }} data-reveal={i * 75}>
              <a href={url} className="platform panel" target="_blank" rel="noopener noreferrer">
                <div className="platform-mark">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>
                </div>
                <h3>{name}</h3>
                <div className="handle">@{url.split("/").filter(Boolean).at(-1)}</div>
                <span>Visit profile <ArrowUpRight size={17} /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
