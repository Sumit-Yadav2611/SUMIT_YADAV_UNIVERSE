import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Github, X } from "lucide-react";
import { SectionTitle } from "@/Components/SectionTitle";
import { github } from "@/profile";
import { ChatArt, DeliveryArt, JobsArt, MovieArt, WeatherArt } from "@/Components/ProjectArt";

import "./projects.css";

const projects = [
  {
    name: "JobBuddy AI",
    category: "Career platform",
    period: "Dec 2026",
    cover: "/work/jobbuddy.webp",
    highlights: ["Turn a résumé into a searchable candidate profile.", "Rank openings by skill match and track each application."],
    repo: "JobBuddy-AI",
    Art: JobsArt,
    description: "Compare a resume against job listings to see which skills match and which are missing. Save roles and track applications from submission to offer.",
    steps: [
      ["Read a resume", "Gemini extracts skills, education, work experience, and projects. The candidate can review the resulting profile before searching."],
      ["Score the match", "I grouped aliases like JS and JavaScript so a spelling difference doesn’t count against a candidate. A weighted score shows which skills match a role."],
      ["Track applications", "Clerk identifies the signed-in candidate. Drizzle stores their saved jobs and application stages in PostgreSQL."],
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Clerk"],
    url: "https://job-buddy-ai-blue.vercel.app/",
    link: "Live demo",
  },
  {
    name: "CineMatch AI",
    category: "Recommendation engine",
    period: "Dec 2026",
    cover: "/work/cinematch.svg",
    highlights: ["Compare movie tags using scikit-learn.", "Search in plain English with Gemini."],
    repo: "AI-Movie-Recommender-Streamlit",
    Art: MovieArt,
    description: "Find five movies similar to a favorite using cast, genre, and keyword data from TMDB. Ask Gemini for suggestions based on a mood or genre.",
    steps: [
      ["Describe each film", "I joined the TMDB 5000 movies and credits datasets, then combined genres, keywords, and cast into a set of tags for each movie."],
      ["Find five neighbors", "The recommender compares films by their tags and returns the five closest matches to the movie the viewer picks."],
      ["Search by mood", "Viewers can also type a request like “a light comedy for tonight.” Gemini interprets the mood and genre to suggest films."],
    ],
    stack: ["Python", "Streamlit", "scikit-learn", "Gemini"],
  },
  {
    name: "SumoChat AI",
    category: "Multimodal assistant",
    period: "Aug 2026",
    cover: "/work/sumochat.webp",
    highlights: ["Extract PDF text on the server for Gemini.", "Preview and save FLUX images generated in chat."],
    repo: "SumoChat-AI",
    Art: ChatArt,
    description: "Ask questions about a PDF, analyze an image, or generate artwork in a single chat. Try it as a guest or sign in to save conversations.",
    steps: [
      ["Ask about a file", "The Node.js server extracts text from an uploaded PDF and passes it to Gemini with the question. The same chat also accepts images."],
      ["Keep conversations separate", "Guests can try a chat right away. For signed-in users, the server checks a JWT and loads that user’s history from MongoDB."],
      ["Generate an image", "I connected FLUX through Cloudflare Workers AI. Users can preview the result in the conversation and download it directly."],
    ],
    stack: ["React", "Node.js", "MongoDB", "Gemini"],
  },
  {
    name: "Tomato Live",
    category: "Dispatch backend",
    period: "Dec 2026",
    cover: "/work/tomato.svg",
    highlights: ["Check rider capacity and order state in one transaction.", "Stream live delivery updates to customers."],
    repo: "Tomato-Live-Order-dispatch-and-live-Tracking-",
    Art: DeliveryArt,
    description: "A delivery backend that matches orders to nearby riders. Database transactions prevent double assignments, and customers get live location and ETA updates.",
    steps: [
      ["Find a nearby rider", "When an order is ready, a background worker ranks nearby riders who still have room for another delivery."],
      ["Accept exactly once", "One SQLite transaction checks the order and the rider’s capacity. My test simulates five simultaneous acceptances and verifies a single winner."],
      ["Follow the delivery", "As location updates arrive, the service recalculates the ETA and streams updates to clients over WebSockets or server-sent events."],
    ],
    stack: ["Python", "FastAPI", "SQLite", "WebSockets"],
    url: "https://tomato-live-api-production-09c031f5.up.railway.app/docs",
    link: "API docs",
  },
  {
    name: "Weather Hub",
    category: "Weather dashboard",
    period: "Jun 2026",
    cover: "/work/weather.webp",
    highlights: ["Save favorite cities and compare five-day forecasts.", "Switch between map layers with Leaflet."],
    repo: "Weather-Hub",
    Art: WeatherArt,
    description: "Look up a city by voice or text to compare hourly forecasts, check air quality, and explore weather conditions on an interactive map.",
    steps: [
      ["Choose a location", "Visitors can say a city name, type it, or allow the browser to use their current location. They can save favorite cities for later."],
      ["Compare conditions", "I used OpenWeather data to show current air quality alongside hourly forecasts and a five-day outlook."],
      ["Explore the map", "Leaflet layers show how conditions vary across the surrounding area. Visitors can switch between layers and move around the map."],
    ],
    stack: ["React", "Tailwind CSS", "Leaflet", "OpenWeather"],
    url: "https://weather-hub-phi.vercel.app/",
    link: "Live demo",
  },
];

function ProjectLinks({ project }) {
  const { name, repo, url, link } = project;
  const source = `${github}/${repo}`;
  return (
    <div className="project-links">
      <a aria-label={`Code for ${name} on GitHub`} href={source} target="_blank" rel="noopener noreferrer">
        <Github size={17} /> Code
      </a>
      {url && (
        <a aria-label={`${link} for ${name}`} href={url} target="_blank" rel="noopener noreferrer">
          {link} <ArrowUpRight size={17} />
        </a>
      )}
    </div>
  );
}

function ProjectCard({ index, onOpen }) {
  const project = projects[index];
  const { name, cover, description, stack, category, period, highlights } = project;
  const side = index % 2 ? 1 : -1;
  return (
    <article className="project">
      <span className="stop" aria-hidden="true">0{index + 1}</span>
      <div className="project-picture" data-reveal="" data-side={side}>
        <button className="cover" aria-haspopup="dialog" aria-label={`Explore ${name}`} onClick={() => onOpen(index)}>
          <img src={cover} alt="" loading="lazy" />
          <span><ArrowUpRight size={19} /></span>
        </button>
      </div>
      <div className="project-content" data-reveal="65" data-side={-side}>
        <div className="project-meta"><span>{category}</span><span>{period}</span></div>
        <h3>{name}</h3>
        <p>{description}</p>
        <ul className="highlights">
          {highlights.map((line) => <li key={line}><Check size={17} />{line}</li>)}
        </ul>
        <ul className="tags">{stack.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="project-actions">
          <button className="text-link learn-more" aria-label={`How it works, ${name}`}
            aria-haspopup="dialog" onClick={() => onOpen(index)}>
            How it works <ArrowRight size={17} />
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function ProjectDetails({ initial, onClose }) {
  const [index, setIndex] = useState(initial);
  const dialog = useRef(null);
  const body = useRef(null);
  const project = projects[index];
  const { Art, name, steps } = project;
  useEffect(() => {
    dialog.current.showModal();
  }, []);

  function navigate(direction) {
    setIndex((index + direction + projects.length) % projects.length);
    body.current.scrollTop = 0;
  }

  return (
    <dialog className="case" ref={dialog} onClose={onClose} aria-labelledby="case-heading"
      onClick={(e) => { if (e.target === e.currentTarget) dialog.current.close(); }}>
      <div className="case-bar">
        <h2 id="case-heading" aria-live="polite">{name}</h2>
        <button className="icon-button" aria-label="Close project details" onClick={() => dialog.current.close()}><X /></button>
      </div>
      <div ref={body} className="case-body" tabIndex="0" role="region" aria-label="How it works">
        <div key={name} className="case-layout">
          <div>
            <div className="art"><Art /></div>
            <ProjectLinks project={project} />
          </div>
          <ol>
            {steps.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </div>
      <div className="case-bar">
        <button className="text-link" onClick={() => navigate(-1)}><ArrowLeft size={17} /> Previous</button>
        <span>{index + 1} / {projects.length}</span>
        <button className="text-link" onClick={() => navigate(1)}>Next <ArrowRight size={17} /></button>
      </div>
    </dialog>
  );
}

export function Projects() {
  const [selected, select] = useState(null);
  return (
    <section id="projects" className="band" aria-labelledby="projects-title">
      <div className="section wrap">
        <SectionTitle id="projects-title">Projects</SectionTitle>
        <div className="timeline project-grid featured" data-track="">
          {projects.slice(0, 3).map((project, i) => <ProjectCard key={project.repo} index={i} onOpen={select} />)}
        </div>
        <details className="more-projects">
          <summary>
            <span className="closed-label">Show more projects</span>
            <span className="open-label">Show fewer projects</span>
            <ChevronDown size={18} />
          </summary>
          <div className="timeline project-grid" data-track="">
            {projects.slice(3).map((project, i) => <ProjectCard key={project.repo} index={i + 3} onOpen={select} />)}
          </div>
        </details>
        <div className="repos">
          <a className="text-link" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
            All repositories <ArrowUpRight size={18} />
          </a>
        </div>
        {selected !== null && <ProjectDetails initial={selected} onClose={() => select(null)} />}
      </div>
    </section>
  );
}
