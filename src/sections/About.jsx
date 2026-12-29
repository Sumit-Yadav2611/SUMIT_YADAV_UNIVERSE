import { ArrowUpRight, GraduationCap } from "lucide-react";
import { github, leetcode } from "@/profile";
import "./about.css";

const education = [
  ["2024 – 2028 · Expected", "National Institute of Technology Patna", "B.Tech in Computer Science and Engineering"],
  ["March 2023", "Pt. Ram Awadh Inter College", "Class XII · 95%"],
  ["March 2021", "Pt. Ram Awadh Inter College", "Class X · 87.6%"],
];

const milestones = [
  ["480+", "LeetCode problems"],
  ["1,478", "LeetCode contest rating"],
  ["75 days", "LeetCode streak"],
  ["21,626", "JEE Main 2024 rank"],
];

export function About() {
  return (
    <section id="about" className="section wrap" aria-labelledby="about-title">
      <div className="split">
        <div data-reveal="">
          <h2 id="about-title">About me<span>.</span></h2>
          <p className="body-copy">
            I’m Sumit, a Computer Science student at NIT Patna. I like working on the
            parts of an app you only notice when something goes wrong.
          </p>
          <p className="body-copy">
            What happens if five riders tap “Accept” on the same delivery at once?
            For Tomato Live, I put the order and capacity checks in one database
            transaction. Then I wrote a test that sends five requests at once and
            checks that only one succeeds.
          </p>
          <div className="coding-links">
            <a className="text-link" href={leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode profile <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
              GitHub profile <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="education" data-reveal="100">
          <h3><GraduationCap aria-hidden="true" /> Education</h3>
          <ol>
            {education.map(([year, school, detail]) => (
              <li key={year}>
                <span>{year}</span>
                <h4>{school}</h4>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <dl className="milestones" aria-label="Achievements from my resume">
        {milestones.map(([value, label], i) => (
          <div key={label} data-reveal={i * 90}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </section>
  );
}
