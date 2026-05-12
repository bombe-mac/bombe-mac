"use client";
import { useState } from "react";

const projects = [
  {
    num: "01",
    title: "Appledore",
    tags: ["Full Stack", "MERN"],
    year: "2025",
    desc: "Built and deployed a TypeScript MERN platform for categorized link management with JWT auth, bcrypt-secured passwords, Express REST APIs, and Zod validation. Responsive React UI.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Zod",
      "Bcrypt",
      "TypeScript",
      "Vercel",
      "Render",
    ],
    links: [
      { label: "GitHub ↗", url: "https://github.com/bombe-mac/appledore" },
      { label: "Live Demo ↗", url: "https://appledore.jatinnayyar.dev/" },
    ],
  },
  {
    num: "02",
    title: "BanterRoom",
    tags: ["Real-time", "WebSockets"],
    year: "2026",
    desc: "Built a scalable real-time chat app with room-based messaging, JWT-secured WebSocket connections, and MongoDB persistence. Integrated a Next.js frontend with an Express backend and Redis pub/sub for concurrency.",
    stack: [
      "Node.js",
      "Express",
      "Next.js",
      "WebSockets",
      "Redis Pub/Sub",
      "MongoDB",
      "JWT",
    ],
    links: [
      { label: "GitHub ↗", url: "https://github.com/bombe-mac/BanterRoom" },
      { label: "Live Demo ↗", url: "https://banterroom.jatinnayyar.dev/" },
    ],
  },
  {
    num: "03",
    title: "LeetCode Backend",
    tags: ["WebSockets", "Pub/Sub"],
    year: "2026",
    desc: "Designed and implemented a distributed backend architecture simulating asynchronous code submission workflows used in online judges like LeetCode. Built scalable job processing using Redis queues, worker-based execution, Pub/Sub messaging, and WebSocket-driven real-time updates.",
    stack: ["Pub/SUb", "Websockets", "Distributed workers"],
    links: [
      { label: "GitHub ↗", url: "https://github.com/bombe-mac/leetcode-backend" },
    ],
  },
  {
    num: "04",
    title: "Blog CMS",
    tags: ["Full Stack", "CMS"],
    year: "2025",
    desc: "Full-stack blog CMS with authentication, CRUD workflows, and global state via Redux Toolkit. Responsive Tailwind UI with Appwrite backend integration.",
    stack: ["React.js", "Tailwind CSS", "Appwrite", "Redux Toolkit"],
    links: [
      { label: "GitHub ↗", url: "https://github.com/bombe-mac/My-Blogs" },
    ],
  },
];

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleProject = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="projects">
      <div className="section-meta reveal">03 / Projects</div>
      <div className="projects-list">
        {projects.map((project, i) => (
          <div key={project.num} className="reveal" style={{ transitionDelay: `${i * 0.04}s` }}>
            <div
              className={`project-row ${openIndex === i ? "active-row" : ""}`}
              onClick={() => toggleProject(i)}
            >
              <span className="project-num">{project.num}</span>
              <div className="project-info">
                <div className="project-title">{project.title}</div>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="project-year">{project.year}</span>
              <span className="project-arrow">→</span>
            </div>
            <div className={`project-detail ${openIndex === i ? "open" : ""}`}>
              <div className="project-detail-inner">
                <div>
                  <p className="project-desc">{project.desc}</p>
                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project-links">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
