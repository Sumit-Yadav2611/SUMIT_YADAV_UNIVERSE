import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Github, X } from "lucide-react";
import { github } from "@/profile";
import { ChatArt, DeliveryArt, JobsArt, MovieArt, WeatherArt } from "@/Components/ProjectArt";

import "./projects.css";

const projects = [
  {
    name: "JobBuddy AI",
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
  const { name, Art, description, stack } = project;
  return (
    <article className="project" data-reveal={(index % 3) * 80}>
      <div className="art"><Art /></div>
      <div className="project-heading">
        <h3>{name}</h3>
        <ProjectLinks project={project} />
      </div>
      <p>{description}</p>
      <ul>{stack.map((item) => <li key={item}>{item}</li>)}</ul>
      <button className="text-link learn-more" aria-label={`How it works, ${name}`}
        aria-haspopup="dialog" onClick={() => onOpen(index)}>
        How it works <ArrowRight size={17} />
      </button>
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
    <section id="projects" className="section wrap" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal="">
        <h2 id="projects-title">Selected projects<span>.</span></h2>
        <a className="text-link" href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
          All repositories <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="project-grid featured">
        {projects.slice(0, 3).map((project, i) => <ProjectCard key={project.repo} index={i} onOpen={select} />)}
      </div>
      <details className="more-projects">
        <summary>
          <span className="closed-label">Show more projects</span>
          <span className="open-label">Show fewer projects</span>
          <ChevronDown size={18} />
        </summary>
        <div className="project-grid">
          {projects.slice(3).map((project, i) => <ProjectCard key={project.repo} index={i + 3} onOpen={select} />)}
        </div>
      </details>
      {selected !== null && <ProjectDetails initial={selected} onClose={() => select(null)} />}
    </section>
  );
}
