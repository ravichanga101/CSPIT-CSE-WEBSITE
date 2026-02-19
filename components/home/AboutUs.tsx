// components/home/AboutUs.tsx
// Equivalent of include/about_us.php

import { data } from "@/config/site_data";

const stats = [
  { value: data.total_publications, label: "Publications" },
  { value: data.student_teacher_ratio, label: "Student Teacher Ratio" },
  { value: data.total_number_of_student, label: "Number of Students" },
  { value: data.total_workshops_org, label: "Events Organized" },
  { value: data.total_projects_and_grants, label: "Grant Received" },
  {
    value: data.placement_percent,
    label: `Placement – ${data.placement_year}`,
  },
];

export default function AboutUs() {
  return (
    <section id="about_us" className="section-about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Us</h2>
        </div>
        <h5 className="about-intro">
          The Department of {data.name_of_dept} (Estd.&nbsp;{data.dept_esta})
          offers {data.dept_b_tech_seats} seats in B.&nbsp;Tech. (CSE).
        </h5>

        <div className="stats-grid">
          {stats.map(({ value, label }) => (
            <div key={label} className="stat-card">
              <h2 className="stat-value">{value}</h2>
              <h3 className="stat-label">{label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
