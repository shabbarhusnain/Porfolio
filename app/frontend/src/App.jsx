import React from "react";
import GithubApi from "./components/GithubApi";
import "@/App.css";
import { Github, Linkedin, Mail, Route } from "lucide-react";
import Hero from "@/components/Hero.jsx";
import About from "@/components/About.jsx";
import Workflow from "@/components/Workflow.jsx";
import Projects from "@/components/Projects.jsx";
import Contact from "@/components/Contact.jsx";
import { portfolioData } from "@/data/mock";

const App = () => {
  const { personal } = portfolioData;
  const socialLinks = [
    { icon: Github, href: personal.github, label: "GitHub" },
    { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
  ];

  return (
    <div className="site-shell">
      <header className="site-nav">
        <a className="site-brand" href="#home" aria-label={`${personal.name} home`}>
          {personal.name}
          <span className="brand-dot">.</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          {[
            ["About", "about"],
            ["How I work", "workflow"],
            ["Projects", "projects"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <a className="nav-contact" href={`mailto:${personal.email}`}>Let&apos;s talk</a>
      </header>

      <main>
        <Hero data={personal} />
        <About data={portfolioData} />
        <Workflow />
        <Projects data={portfolioData.projects} githubUrl={personal.github} />
        <GithubApi />
        <Contact data={personal} />
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {personal.name}</p>
        <div className="social-links" aria-label="Social links">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} aria-label={label} target={label === "Email" ? undefined : "_blank"} rel="noreferrer">
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
        <a className="back-to-top" href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
};

export default App;
