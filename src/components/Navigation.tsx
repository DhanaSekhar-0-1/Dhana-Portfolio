import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X, Sun, Moon } from "lucide-react";
const links = ["About", "Experience", "Projects", "Skills", "Education"];
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(
    document.documentElement.classList.contains("light"),
  );
  const [active, setActive] = useState("");
  useEffect(() => {
    if (open)
      document
        .querySelector<HTMLAnchorElement>("#nav a")
        ?.focus({ preventScroll: true });
  }, [open]);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () =>
      setActive(
        links
          .filter(
            (label) =>
              (document
                .getElementById(label.toLowerCase())
                ?.getBoundingClientRect().top ?? Infinity) < 160,
          )
          .pop() ?? "",
      );
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <a className="brand" href="#home">
          <span>DS</span>Dhana Sekhar
        </a>
        <nav id="nav" className={open ? "open" : ""}>
          {links.map((label) => (
            <a
              key={label}
              aria-current={active === label ? "location" : undefined}
              href={"#" + label.toLowerCase()}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            aria-label={light ? "Use dark theme" : "Use light theme"}
            onClick={() => {
              document.documentElement.classList.toggle("light", !light);
              setLight(!light);
              try {
                localStorage.setItem("theme", light ? "dark" : "light");
              } catch {
                /* storage disabled */
              }
            }}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a className="btn compact" href="#contact">
            Let’s talk <ArrowUpRight />
          </a>
          <button
            ref={toggle}
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
