import { ArrowDownToLine, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { resume } from "@/profile";

const sections = ["Home", "Projects", "About", "Skills", "Certificates", "Contact"];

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
    const elements = sections.map((label) => document.getElementById(label.toLowerCase()));
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const atEnd = window.scrollY >= range - 2;
      const progress = Math.max(0, Math.min(1, window.scrollY / (range || 1)));
      header.current.style.setProperty("--progress", progress);
      const marker = header.current.offsetHeight + 40;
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
          {sections.map((label) => {
            const id = label.toLowerCase();
            return (
              <a key={id} href={`#${id}`} aria-current={id === current ? "location" : undefined}
                onClick={() => setOpen(false)}>{label}</a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
