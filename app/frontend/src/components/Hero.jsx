import React from "react";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";

const Hero = ({ data, stats }) => {
  const socials = [
    { icon: Github, href: data?.github, label: "GitHub" },
    { icon: Linkedin, href: data?.linkedin, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${data?.email}`, label: "Email" },
    { icon: MessageCircle, href: data?.whatsapp, label: "WhatsApp" },
  ];

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="eyebrow">Frontend + Backend Web Development</p>
        <h1>{data?.name}</h1>
        <p className="hero-title">{data?.title}</p>
        <p className="hero-tagline">{data?.tagline}</p>

        <div className="hero-actions">
          <a className="button-primary" href="#contact">Get in touch</a>
          <a className="button-secondary" href="#projects">View projects</a>
        </div>

        <div className="hero-social social-links" aria-label="Social links">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={label === "Email" ? undefined : "_blank"}
              rel="noreferrer"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>

        {stats && (
          <div className="stats-row" aria-label="Portfolio stats">
            {Object.entries(stats).map(([key, value]) => (
              <div className="stat-item" key={key}>
                <span className="stat-value">{value}</span>
                <span className="stat-label">{key}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="hero-portrait-wrap">
        <img
          className="hero-portrait"
          src="/profile.png"
          alt={`Portrait of ${data?.name}`}
          width="450"
          height="560"
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </section>
  );
};

export default Hero;
