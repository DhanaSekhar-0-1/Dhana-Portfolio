import {
  ArrowUpRight,
  Github,
  Plus,
  Route,
  ChartSpline,
  Headphones,
  Workflow,
  MessagesSquare,
  Layers3,
} from "lucide-react";
import { projects, crm } from "../data/projects";
import { profile } from "../data/profile";
const icons = [ChartSpline, Route, Headphones, Workflow, MessagesSquare];
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
export default function Projects() {
  return (
    <section id="projects" className="band">
      <div className="wrap">
        <small>Portfolio</small>
        <h2>Featured projects</h2>
        <div className="cards">
          {projects.map((p, i) => {
            const Icon = icons[i];
            return (
              <article key={p.repo} className="project panel">
                <div className="projectBody">
                  <div className="category">
                    <Icon />
                    {p.category}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <Tags items={p.stack} />
                  <details>
                    <summary>
                      Case study <Plus />
                    </summary>
                    <p>{p.detail}</p>
                    <ol className="flow">
                      {p.flow.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </details>
                  <div className="links">
                    {p.demo && (
                      <a href={p.demo}>
                        Live demo <ArrowUpRight />
                      </a>
                    )}
                    {p.api && (
                      <a href={p.api}>
                        API metrics <ArrowUpRight />
                      </a>
                    )}
                    {p.video && (
                      <a href={p.video}>
                        Watch demo <ArrowUpRight />
                      </a>
                    )}
                    <a href={profile.github + "/" + p.repo}>
                      <Github /> GitHub
                    </a>
                  </div>
                </div>
                {p.demo && (
                  <a href={p.demo} className="preview">
                    <img
                      loading="lazy"
                      src="/images/forecast.jpg"
                      alt="Open the Way2Agri forecasting dashboard"
                    />
                  </a>
                )}
              </article>
            );
          })}
        </div>
        <article className="crm panel">
          <div className="category">
            <Layers3 />
            CRM technology
          </div>
          <h3>{crm.title}</h3>
          <p>{crm.summary}</p>
          <Tags items={crm.stack} />
        </article>
      </div>
    </section>
  );
}
