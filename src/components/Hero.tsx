import {
  ArrowDown,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  BrainCircuit,
  Code2,
  Database,
} from "lucide-react";
import { profile } from "../data/profile";

export function Socials() {
  return (
    <div className="socials">
      <a aria-label="GitHub" href={profile.github}>
        <Github />
      </a>
      <a aria-label="LinkedIn" href={profile.linkedin}>
        <Linkedin />
      </a>
      <a aria-label="Email" href={"mailto:" + profile.email}>
        <Mail />
      </a>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap intro">
        <div className="copy">
          <div className="availability">
            <i /> Available for opportunities
          </div>
          <h1>
            Dhana Sekhar
            <br />
            Dandugula<span>.</span>
          </h1>
          <div className="role">AI/ML Engineer</div>
          <p>
            I build AI systems that read utility meters, forecast prices and
            help support teams answer complex questions.
          </p>
          <div className="actions">
            <a href="#projects" className="btn">
              View projects <ArrowDown />
            </a>
            <a
              href={profile.resume}
              className="btn secondary"
              target="_blank"
              rel="noopener"
            >
              <FileText /> Résumé
            </a>
          </div>
          <div className="meta">
            <Socials />
            <span>
              <MapPin />
              {profile.location}
            </span>
          </div>
        </div>
        <div className="visual">
          <svg className="mesh" viewBox="0 0 900 540" aria-hidden="true">
            {Array.from({ length: 46 }, (_, i) => (
              <path
                key={i}
                d={
                  "M0 " +
                  (370 + i * 2) +
                  " C230 " +
                  (420 - i * 6) +
                  " 260 " +
                  (70 + i * 10) +
                  " 485 " +
                  (245 + i * 3) +
                  " S740 " +
                  (480 - i * 8) +
                  " 920 " +
                  (110 + i * 6)
                }
              />
            ))}
          </svg>
          <div className="orbit">
            <img src="/images/dhanush_pic.png" alt={profile.name} />
            <span>
              <BrainCircuit />
            </span>
            <span>
              <Code2 />
            </span>
            <span>
              <Database />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
