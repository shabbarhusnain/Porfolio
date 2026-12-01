import React from "react";
import {
  BarChart3,
  Brain,
  Code,
  Code2,
  Database,
  Globe,
  LayoutDashboard,
  Search,
  Smartphone,
  Trophy,
  Wand,
} from "lucide-react";

const categoryIcons = [Code2, Brain, Globe, Smartphone, Database, Trophy];
const serviceIcons = { LayoutDashboard, Search, Wand, BarChart3, Database, Code };

const About = ({ data }) => {
  const skillCategories = Object.entries(data?.skills ?? {});

  return (
    <section id="about" className="section">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-kicker">About & skills</p>
          <h2>Building practical software, end to end.</h2>
          {data?.personal?.bio && <p>{data.personal.bio}</p>}
        </div>

        <div className="skills-grid">
          {skillCategories.map(([category, skills], index) => {
            const Icon = categoryIcons[index % categoryIcons.length];
            return (
              <article className="content-card" key={category}>
                <div className="service-icon"><Icon size={19} aria-hidden="true" /></div>
                <h3 className="card-title">{category}</h3>
                <ul className="tag-list">
                  {skills.map((skill, skillIndex) => (
                    <li className="tag" key={`${skill}-${skillIndex}`}>{skill}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {data?.services?.length > 0 && (
          <div className="services-section">
            <div className="section-heading">
              <p className="section-kicker">What I offer</p>
              <h2 className="subsection-title">Ways I can contribute</h2>
            </div>
            <div className="services-grid">
              {data.services.map((service, index) => {
                const Icon = serviceIcons[service.icon] || Code;
                return (
                  <article className="content-card service-card" key={`${service.title}-${index}`}>
                    <div className="service-icon"><Icon size={19} aria-hidden="true" /></div>
                    <h3 className="card-title">{service.title}</h3>
                    {service.description && <p>{service.description}</p>}
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {(data?.education?.length > 0 || data?.certifications?.length > 0) && (
          <div className="education-section">
            <div className="education-grid">
              {data?.education?.length > 0 && (
                <div>
                  <p className="section-kicker">Background</p>
                  <h3 className="subsection-title">Education</h3>
                  <div className="cert-list">
                    {data.education.map((item, index) => (
                      <article className="content-card" key={`${item.degree}-${index}`}>
                        <h4 className="card-title">{item.degree}</h4>
                        <p className="education-meta">{item.institution}</p>
                        <p className="education-meta">{item.period}{item.gpa ? ` · GPA ${item.gpa}` : ""}</p>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {data?.certifications?.length > 0 && (
                <div>
                  <p className="section-kicker">Continued learning</p>
                  <h3 className="subsection-title">Certifications</h3>
                  <div className="cert-list">
                    {data.certifications.map((cert, index) => {
                      const Tag = cert.url ? "a" : "div";
                      return (
                        <Tag
                          className="cert-link"
                          href={cert.url}
                          target={cert.url ? "_blank" : undefined}
                          rel={cert.url ? "noreferrer" : undefined}
                          key={`${cert.title}-${index}`}
                        >
                          <h4>{cert.title}</h4>
                          <p className="certification-meta">{cert.issuer}{cert.date ? ` · ${cert.date}` : ""}</p>
                        </Tag>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {data?.achievements?.length > 0 && (
          <div className="services-section">
            <p className="section-kicker">Recognition</p>
            <h3 className="subsection-title">Achievements</h3>
            <ul className="cert-list">
              {data.achievements.map((achievement, index) => (
                <li className="content-card" key={`${achievement}-${index}`}>{achievement}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default About;
