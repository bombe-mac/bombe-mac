"use client";

export default function Marquee() {
  const text =
    "Full Stack \u00A0·\u00A0 MERN Stack \u00A0·\u00A0 Backend Systems \u00A0·\u00A0 Real-time Apps \u00A0·\u00A0 Scalable Systems \u00A0·\u00A0 DSA \u00A0·\u00A0 Problem Solving \u00A0·\u00A0 Modern Web Tech \u00A0·\u00A0 REST APIs \u00A0·\u00A0 WebSockets \u00A0·\u00A0 Databases \u00A0·\u00A0 ";

  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        <span className="marquee-text">{text}</span>
        <span className="marquee-text">{text}</span>
        <span className="marquee-text">{text}</span>
      </div>
    </div>
  );
}
