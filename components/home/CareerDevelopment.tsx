// components/home/CareerDevelopment.tsx
// Equivalent of include/career_development.php

const activities = [
  "Internship Support",
  "Higher Education / Foreign Education Guidance",
  "Aptitude Training",
  "Soft Skills / Personality Development",
  "Mock Interview",
  "On-Campus and Off-Campus Recruitment",
  "Training for IELTS, TOEFL, GRE, GMAT, CAT, GPSC, UPSC and more",
];

export default function CareerDevelopment() {
  return (
    <section id="career" className="section-career">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Career Development &amp; Placement</h2>
        </div>
        <p className="career-description">
          The Career Development and Placement Cell (CDPC) is a vital cell that
          supports students&apos; professional growth and connects them with lucrative
          opportunities. It provides career counseling, skill development
          workshops, resume-building assistance, interview preparation, and
          partnerships with employers. Its mission is to empower students with
          the resources and knowledge needed for a successful career journey.
        </p>
        <p className="career-activities-heading">Activities Carried Out:</p>
        <ul className="career-activities">
          {activities.map((a) => (
            <li key={a}>
              <i className="ion-android-checkmark-circle" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
