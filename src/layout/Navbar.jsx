import { ArrowDownToLine, ArrowUp, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { resume } from "@/profile";

const sections = [
  ["home", "Home"], ["about", "About"], ["education", "Education"],
  ["skills", "Skills"], ["projects", "Projects"], ["achievements", "Achievements"],
  ["coding-profiles", "Coding Profiles"], ["certificates", "Certifications"], ["contact", "Contact"],
];

function ThemeSwitch() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  const label = dark ? "Switch to light mode" : "Switch to dark mode";

  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The toggle still works for this visit when storage is disabled.
    }
  }

  return (
    <button className="icon-button" onClick={toggle} aria-label={label} title={label}>
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const elements = sections.map(([id]) => document.getElementById(id));
    const tracks = Array.from(document.querySelectorAll("[data-track]"));
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const atEnd = window.scrollY >= range - 2;
      const progress = Math.max(0, Math.min(1, window.scrollY / (range || 1)));
      header.current.style.setProperty("--progress", progress);
      header.current.toggleAttribute("data-scrolled", window.scrollY > window.innerHeight * .65);
      const marker = header.current.offsetHeight + 50;
      for (const track of tracks) {
        const rect = track.getBoundingClientRect();
        if (!rect.height) continue;
        const distance = (window.innerHeight * .58 - rect.top) / rect.height;
        track.style.setProperty("--travel", Math.min(1, Math.max(0, distance)));
      }
      const active = elements.findLast((element) => element.getBoundingClientRect().top <= marker);
      setCurrent(atEnd ? "contact" : active?.id ?? "home");
    }
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap navbar">
        <a className="logo" href="#home" onClick={() => setOpen(false)}>
          <span className="monogram">SY<span>.</span></span>
          <span className="wordmark">Universe</span>
          <span className="sr-only"> Sumit Yadav, home</span>
        </a>
        <div className="nav-actions">
          <ThemeSwitch />
          <a className="btn btn-ink" href={resume} download onClick={() => setOpen(false)}>
            Resume <ArrowDownToLine size={16} />
          </a>
          <button ref={toggle} className="icon-button menu-toggle" aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="primary-nav" aria-label="Main" className={open ? "links expanded" : "links"}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={id === current ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
      <a className="back-top" href="#home" aria-label="Back to top" onClick={() => setOpen(false)}>
        <ArrowUp size={21} />
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="22" pathLength="1" />
        </svg>
      </a>
    </header>
  );
}
