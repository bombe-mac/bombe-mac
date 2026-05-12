"use client";

const education = [
  {
    year: "2024 – Present",
    type: "Undergraduate",
    title: "B.Tech in Computer Science and Engineering",
    org: "Indian Institute of Information Technology, Sri City",
    desc: "GPA: 8.65/10.",
  },
];

export default function Education() {
  return (
    <section id="education">
      <div className="section-meta reveal">05 / Education</div>
      <div className="timeline">
        {education.map((edu, i) => (
          <div
            key={edu.title}
            className="timeline-item reveal"
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className="timeline-left">
              <div className="timeline-year">{edu.year}</div>
              <div className="timeline-type">{edu.type}</div>
            </div>
            <div className="timeline-right">
              <div className="timeline-title">{edu.title}</div>
              <div className="timeline-org">{edu.org}</div>
              <div className="timeline-desc">{edu.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
