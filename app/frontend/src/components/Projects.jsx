import React from "react";
import { ExternalLink, Github, Star } from "lucide-react";

const Projects = ({ data = [], githubUrl }) => (
  <section id="projects" className="section">
    <div className="section-inner">
      <div className="section-heading">
        <p className="section-kicker">Selected work</p>
        <h2>Projects I&apos;ve worked on.</h2>
        <p>Some examples of software and products I&apos;ve built.</p>
      </div>

      <div className="projects-grid">
        {data.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-topline">
              {project.period && <span className="project-period">{project.period}</span>}
              {project.featured && (
                <span className="project-featured"><Star size={13} aria-hidden="true" /> Featured</span>
              )}
            </div>
            <h3>{project.title}</h3>
            {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
            <p className="project-description">{project.description}</p>
            {project.contribution && (
              <p className="project-contribution">{project.contribution}</p>
            )}
            {project.recognition && (
              <p className="project-recognition">{project.recognition}</p>
            )}
            {project.highlights?.length > 0 && (
              <ul className="project-highlights">
                {project.highlights.map((highlight, index) => (
                  <li key={`${project.id}-highlight-${index}`}>{highlight}</li>
                ))}
              </ul>
            )}
            {project.tech?.length > 0 && (
              <ul className="tag-list" aria-label={`${project.title} technologies`}>
                {project.tech.map((technology, index) => (
                  <li className="tag" key={`${technology}-${index}`}>{technology}</li>
                ))}
              </ul>
            )}
            {(project.demo || project.codeLinks?.length > 0) && (
              <div className="project-links">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <ExternalLink size={15} aria-hidden="true" /> Admin panel login
                  </a>
                )}
                {project.codeLinks?.map((link) => (
                  <a href={link.url} target="_blank" rel="noreferrer" key={link.url}>
                    <Github size={15} aria-hidden="true" /> {link.label}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

    
    </div>
  </section>
);

export default Projects;
