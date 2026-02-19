"use client";
// components/home/FacultySlider.tsx
// Equivalent of include/facutly_slider.php
// NOTE: This was commented out in home.php — uncomment <FacultySlider /> in views/home.tsx to enable.

import { useState } from "react";
import { links } from "@/config/site_data";

// Slice off index-0 null, get faculty 1-29
const faculty = links.faculty.slice(1).filter(Boolean);

export default function FacultySlider() {
  const [startIdx, setStartIdx] = useState(0);
  const visible = 3;

  const prev = () =>
    setStartIdx((i) => (i - 1 + faculty.length) % faculty.length);
  const next = () => setStartIdx((i) => (i + 1) % faculty.length);

  const visibleFaculty = Array.from(
    { length: visible },
    (_, i) => faculty[(startIdx + i) % faculty.length]
  );

  return (
    <section id="team" className="section-faculty">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Faculties</h2>
        </div>
        <div className="faculty-carousel">
          <button className="faculty-nav-btn" onClick={prev} aria-label="Previous">
            &#8249;
          </button>
          <div className="faculty-cards">
            {visibleFaculty.map((member, i) => {
              if (!member) return null;
              return (
                <div key={i} className="faculty-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={member.photo} alt={member.name} className="faculty-photo" />
                  <div className="faculty-details">
                    <h4 className="faculty-name">{member.name}</h4>
                    <span className="faculty-interest">
                      Areas of Interest: {member.area_of_interest}
                    </span>
                    <div className="faculty-social">
                      <a href={member.profile} target="_blank" rel="noopener noreferrer" aria-label="Profile">
                        <i className="fa fa-id-card" />
                      </a>
                      <a href={`mailto:${member.email}`} aria-label="Email">
                        <i className="fa fa-envelope" />
                      </a>
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <i className="fa fa-linkedin" />
                      </a>
                      <a href={member.web_link} target="_blank" rel="noopener noreferrer" aria-label="Website">
                        <i className="fa fa-globe" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="faculty-nav-btn" onClick={next} aria-label="Next">
            &#8250;
          </button>
        </div>
      </div>
    </section>
  );
}
