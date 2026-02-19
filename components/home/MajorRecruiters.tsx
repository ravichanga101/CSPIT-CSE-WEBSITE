"use client";
// components/home/MajorRecruiters.tsx
// Equivalent of include/major_recruiters.php
// Auto-scrolling recruiter logo carousel (CSS-only, no OWL dependency)

import { links } from "@/config/site_data";

// Slice off the empty index-0 placeholder
const recruiters = links.recruiter.slice(1);

export default function MajorRecruiters() {
  // Duplicate for seamless loop
  const doubled = [...recruiters, ...recruiters];

  return (
    <section id="clients" className="section-recruiters">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Major Recruiters</h2>
        </div>
      </div>
      <div className="recruiter-track-wrapper">
        <div className="recruiter-track">
          {doubled.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${src}-${i}`}
              src={src}
              alt={`Recruiter ${(i % recruiters.length) + 1}`}
              className="recruiter-logo"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
