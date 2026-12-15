import Navigation from "./components/Navigation";
import Hero, { Socials } from "./components/Hero";
import Projects from "./components/Projects";
import {
  profile,
  experience,
  education,
  training,
  certificates,
  skills,
} from "./data/profile";
import {
  Award,
  ArrowUp,
  ArrowUpRight,
  GraduationCap,
  BrainCircuit,
  Braces,
  Cloud,
  Network,
} from "lucide-react";

const skillIcons = [BrainCircuit, Network, Cloud, Braces];
function App() {
  return (
    <>
      <a className="skip" href="#about">
        Skip introduction
      </a>
      <Navigation />
      <main>
        <Hero />
        <section id="about" className="band">
          <div className="wrap split">
            <div>
              <small>About me</small>
              <h2>From model to production</h2>
            </div>
            <div>
              <p>
                I’m Dhana, an AI/ML engineer based in Vijayawada with one year
                of industry experience. I work across computer vision, language
                models and MLOps, from testing a model in Python to monitoring
                it on Azure.
              </p>
              <p>
                My work on smart meters reached a platform serving over 100,000
                consumers. I’m looking for a team where I can build and improve
                AI products people use every day.
              </p>
            </div>
          </div>
        </section>
        <section id="experience" className="wrap">
          <small>Career</small>
          <h2>Work experience</h2>
          {experience.map(([date, role, company, one, two]) => (
            <article className="timeline" key={company}>
              <div>{date}</div>
              <div>
                <h3>{role}</h3>
                <strong>{company}</strong>
                <p>{one}</p>
                <p>{two}</p>
              </div>
            </article>
          ))}
          <details className="training">
            <summary>
              Internships & training <ArrowUpRight />
            </summary>
            {training.map(([title, org]) => (
              <p key={title}>
                <b>{title}</b> · {org}
              </p>
            ))}
          </details>
        </section>
        <Projects />
        <section className="wrap" id="skills">
          <small>Toolkit</small>
          <h2>Technical skills</h2>
          <div className="cards">
            {skills.map(([title, text], i) => {
              const Icon = skillIcons[i];
              return (
                <article key={title} className="panel skill">
                  <Icon />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section className="band" id="education">
          <div className="wrap cards">
            <div>
              <small>Academic background</small>
              <h2>Education</h2>
              {education.map(([degree, college, score]) => (
                <article key={degree} className="record">
                  <GraduationCap />
                  <div>
                    <b>{degree}</b>
                    <p>
                      {college}
                      <br />
                      {score}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div>
              <small>Credentials</small>
              <h2>Certifications</h2>
              {certificates.map(([title, org]) => (
                <article className="record" key={title}>
                  <Award />
                  <div>
                    <b>{title}</b>
                    <p>{org}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap" id="contact">
          <small>Contact</small>
          <h2>Let’s work together.</h2>
          <p>Open to AI/ML engineering roles and freelance projects.</p>
          <a className="email" href={"mailto:" + profile.email}>
            {profile.email} <ArrowUpRight />
          </a>
          <div className="actions">
            <a className="btn" href={profile.resume} download>
              Download résumé
            </a>
            <Socials />
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {profile.name}
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  );
}
export default App;
