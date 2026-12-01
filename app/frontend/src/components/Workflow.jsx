import React from "react";

const workflowSteps = [
  {
    title: "Understand the requirements",
    description: "I clarify what the web app needs to do, who will use it, and the key user flows before choosing how to build it.",
  },
  {
    title: "Plan the backend and API",
    description: "I shape the data model and backend structure, then define the API endpoints the frontend needs to work with.",
  },
  {
    title: "Build the frontend",
    description: "I create clear, responsive interfaces and connect the screens to the app's data and user flows.",
  },
  {
    title: "Integrate and test",
    description: "I connect the frontend with the backend, check the main user journeys, and fix issues across the full stack.",
  },
  {
    title: "Prepare to ship and improve",
    description: "I make sure the app is ready to run, then use feedback and testing to guide the next improvements.",
  },
];

const Workflow = () => (
  <section id="workflow" className="section section-muted">
    <div className="section-inner">
      <div className="section-heading">
        <p className="section-kicker">How I work</p>
        <h2>From requirements to a working web app.</h2>
        <p>I work across the frontend and backend to build, connect, and test complete web experiences.</p>
      </div>
      <ol className="workflow-list">
        {workflowSteps.map((step, index) => (
          <li className="workflow-card" key={step.title}>
            <span className="workflow-number">0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Workflow;
