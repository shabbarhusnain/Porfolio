import React from "react";
import { Github, Linkedin, Mail, MapPin, MessageCircle, Send } from "lucide-react";

const Contact = ({ data }) => (
  <section id="contact" className="section section-muted">
    <div className="section-inner">
      <div className="section-heading">
        <p className="section-kicker">Contact</p>
        <h2>Let&apos;s talk about what you&apos;re building.</h2>
        <p>Reach out about a role, a project, or just to connect.</p>
      </div>

      <div className="contact-layout">
        <ul className="contact-list">
          <li className="contact-item">
            <Mail size={18} aria-hidden="true" />
            <a href={`mailto:${data?.email}`}>{data?.email}</a>
          </li>
          {data?.location && (
            <li className="contact-item">
              <MapPin size={18} aria-hidden="true" />
              <span>{data.location}</span>
            </li>
          )}
          {data?.phone && (
            <li className="contact-item">
              <MessageCircle size={18} aria-hidden="true" />
              <a href={`tel:${data.phone.replace(/[^\d+]/g, "")}`}>{data.phone}</a>
            </li>
          )}
          <li className="contact-item">
            <Github size={18} aria-hidden="true" />
            <a href={data?.github} target="_blank" rel="noreferrer">GitHub</a>
          </li>
          <li className="contact-item">
            <Linkedin size={18} aria-hidden="true" />
            <a href={data?.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </li>
        </ul>

        <div className="contact-callout">
          <h3>Have an opportunity in mind?</h3>
          <p>I&apos;m open to hearing about thoughtful teams, meaningful work, and new opportunities.</p>
          <a className="button-primary" href={`mailto:${data?.email}`}>
            <Send size={16} aria-hidden="true" /> Send an email
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
