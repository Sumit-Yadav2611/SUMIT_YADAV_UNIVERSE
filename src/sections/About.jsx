import { ArrowDownRight, CodeXml, Layers3, BrainCircuit } from "lucide-react";
import "./about.css";

const interests = [
  [CodeXml, "Problem solving", "I practice data structures and algorithms in C++.", "#coding-profiles"],
  [Layers3, "Full-stack development", "I build React interfaces, APIs, and databases.", "#skills"],
  [BrainCircuit, "Applied AI", "I work with language models and recommendation systems.", "#projects"],
];

export function About() {
  return (
    <section id="about" className="section wrap split" aria-labelledby="about-title">
      <div data-reveal="" data-side="-1">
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
        <a className="text-link" href="#projects">Explore my projects <ArrowDownRight size={17} /></a>
      </div>
      <ul className="interests">
        {interests.map((interest, i) => {
          const [Icon, title, detail, link] = interest;
          return (
            <li key={title} data-reveal={i * 95} data-side="1">
              <a href={link}>
                <Icon aria-hidden="true" />
                <div><h3>{title}</h3><p>{detail}</p></div>
                <ArrowDownRight size={18} />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
