"use client";

const experiences = [
  {
    year: "Sep 2025 – Present",
    type: "Community",
    title: "Application Development Core",
    org: "Google Developer Groups (GDG) — IIIT Sri City",
    desc: "Contributing to the design and development of web applications under GDG initiatives. Conducted a Git & GitHub workshop for juniors and collaborated on technical sessions and workshops.",
  },
  {
    year: "Sep 2025 – Present",
    type: "Community",
    title: "Web Development Core",
    org: "IOTA Projects Club — IIIT Sri City",
    desc: "Leading practical web development projects and building responsive applications using the MERN stack and related frameworks.",
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-meta reveal">04 / Experience</div>
      <div className="timeline">
        {experiences.map((exp, i) => (
          <div
            key={exp.title}
            className="timeline-item reveal"
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className="timeline-left">
              <div className="timeline-year">{exp.year}</div>
              <div className="timeline-type">{exp.type}</div>
            </div>
            <div className="timeline-right">
              <div className="timeline-title">{exp.title}</div>
              <div className="timeline-org">{exp.org}</div>
              <div className="timeline-desc">{exp.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
