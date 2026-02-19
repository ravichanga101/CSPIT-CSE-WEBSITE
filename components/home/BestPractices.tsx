// components/home/BestPractices.tsx
// Equivalent of include/best_practices.php

const practices = [
  { icon: "fa-comments-o", text: "Focus on Practical & Project Based Learning" },
  { icon: "fa-certificate", text: "Pre-Placement Orientation Activity" },
  { icon: "fa-desktop", text: "One-to-One Student Career Counselling throughout Graduation" },
  {
    icon: "fa-handshake-o",
    text: "Academic Enrichment through Workshops, Seminars, International Certification and MOOC Courses",
  },
  {
    icon: "fa-file-video-o",
    text: "Continuous Evaluation and Collaborative Learning Environment",
  },
  { icon: "fa-globe", text: "Learning through Expert Sessions and Video Lectures" },
  { icon: "fa-universal-access", text: "Student-Industry Interaction" },
];

export default function BestPractices() {
  return (
    <section id="best-practices" className="section-practices">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Best Practices</h2>
        </div>
        <div className="practices-list">
          {practices.map(({ icon, text }) => (
            <div key={text} className="practice-item">
              <div className="practice-icon">
                <i className={`fa ${icon}`} aria-hidden="true" />
              </div>
              <h4 className="practice-title">{text}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
