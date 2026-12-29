import { useId } from "react";
import { ArrowUp, Clapperboard, Play, Star, BookmarkCheck, BriefcaseBusiness, Check, Cloud, FileText,
  MapPin, Navigation, Sparkles, Sun, Wind } from "lucide-react";
import "./project-art.css";

// Illustrative examples of each project's workflow. All details are decorative.
export function ChatArt() {
  return (
    <div className="illustration chat" aria-hidden="true">
      <div className="chat-prompt">
        <FileText /> Summarize my notes.pdf <ArrowUp />
      </div>
      <div className="chat-response">
        <Sparkles />
        <div>SumoChat AI<i /><i /><i /></div>
      </div>
    </div>
  );
}

export function MovieArt() {
  return (
    <div className="illustration movies" aria-hidden="true">
      <div className="cinema">
        <div className="cinema-brand"><Clapperboard /> CineMatch AI</div>
        <div className="cinema-poster"><Play /></div>
        <div className="cinema-stars">
          {[1, 2, 3, 4, 5].map((id) => <Star key={id} />)}
        </div>
      </div>
      <div className="cinema-picks">5 similar movies</div>
    </div>
  );
}

export function DeliveryArt() {
  const streets = useId();
  return (
    <div className="illustration delivery" aria-hidden="true">
      <svg viewBox="0 0 500 260" preserveAspectRatio="xMidYMid slice" className="route">
        <defs>
          <pattern id={streets} width="95" height="95" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
            <path d="M0 0H95V95H0Z M34 0V95M0 58H95" stroke="white" fill="none" strokeWidth="4" />
          </pattern>
        </defs>
        <rect width="500" height="260" fill={`url(#${streets})`} />
        <path d="M-40 0C30 108 92 75 150 134S170 260 301 300" fill="none" stroke="#ffb49b" strokeWidth="24" />
        <path d="M0 199 500 17M100 -40 213 290M366 -40 477 290" fill="none" stroke="#fff" strokeWidth="9" />
        <path d="M109 197 173 174 160 137 291 89 304 124 392 92"
          fill="none" stroke="#f14831" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="109" cy="197" r="10" fill="#fa4c33" stroke="white" strokeWidth="4" />
      </svg>
      <div className="rider"><Navigation /></div>
      <MapPin className="pin" />
      <div className="eta">On the way <b>8 min</b></div>
    </div>
  );
}

export function JobsArt() {
  return (
    <div className="illustration jobs" aria-hidden="true">
      <div className="job-sheet">
        <div><BriefcaseBusiness /><strong>Software Engineer</strong><BookmarkCheck /></div>
        <div><span>Full-time</span><span>Remote</span></div>
        <i /><i />
      </div>
      <div className="job-status"><Check /> Application saved</div>
    </div>
  );
}

export function WeatherArt() {
  return (
    <div className="illustration weather" aria-hidden="true">
      <div className="forecast">
        <div><MapPin /> Patna</div>
        <strong>27°</strong>
        <div><Wind /> 12 km/h</div>
      </div>
      <Sun className="sun" />
      <Cloud className="cloud" />
    </div>
  );
}
