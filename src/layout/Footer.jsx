import { ArrowUp } from "lucide-react";
import { github, linkedin } from "@/profile";

export function Footer() {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} Sumit Yadav Universe</span>
      <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="#home">Back to top <ArrowUp size={16} /></a>
    </footer>
  );
}
