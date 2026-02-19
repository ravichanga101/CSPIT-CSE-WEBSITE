// config/site_data.ts
// Central data store — replaces PHP's $data and $links arrays.
// Update these values with your real department content.

export interface FacultyMember {
  name: string;
  area_of_interest: string;
  photo: string;
  email: string;
  profile: string;
  linkedin: string;
  web_link: string;
}

// ─── Department Data  ($data in PHP) ─────────────────────────────────────────
export const data = {
  name_of_dept: "Computer Science & Engineering",
  dept_esta: "2010",
  dept_b_tech_seats: "180",

  // About Us stats
  total_publications: "200+",
  student_teacher_ratio: "15:1",
  total_number_of_student: "720+",
  total_workshops_org: "100+",
  total_projects_and_grants: "₹50L+",
  placement_percent: "90%",
  placement_year: "2023–24",

  // Vision & Mission
  vision:
    "To be a center of excellence in Computer Science & Engineering education, research, and innovation, nurturing ethical, skilled, and socially responsible engineers.",
  mission:
    "To provide quality education through a curriculum aligned with industry needs, foster research and innovation, promote ethical values, and develop students into competent professionals.",

  // Contact
  contact_address:
    "Department of CSE, CSPIT, CHARUSAT Campus, Changa – 388421, Dist. Anand, Gujarat, India",
  contact_phone: "+91-2697-265000",
  contact_email: "cse@charusat.ac.in",
};

// ─── Links / Assets  ($links in PHP) ─────────────────────────────────────────
export const links = {
  brochure: "/files/brochure.pdf",

  google_map:
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1764.2219437208332!2d72.81960473591157!3d22.599996854687056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1771326441834!5m2!1sen!2sin",

  // Gallery — index 1-8 (public/img/gallery/)
  gallery: [
    "",
    "/img/gallery/1.jpg",
    "/img/gallery/2.jpg",
    "/img/gallery/3.jpg",
    "/img/gallery/4.jpg",
    "/img/gallery/5.jpg",
    "/img/gallery/6.jpg",
    "/img/gallery/7.jpg",
    "/img/gallery/8.jpg",
  ] as string[],

  // Recruiter logos — index 1-18 (public/img/recruiters/)
  recruiter: [
    "",
    "/img/recruiters/1.png",
    "/img/recruiters/2.png",
    "/img/recruiters/3.png",
    "/img/recruiters/4.png",
    "/img/recruiters/5.png",
    "/img/recruiters/6.png",
    "/img/recruiters/7.png",
    "/img/recruiters/8.png",
    "/img/recruiters/9.png",
    "/img/recruiters/10.png",
    "/img/recruiters/11.png",
    "/img/recruiters/12.png",
    "/img/recruiters/13.png",
    "/img/recruiters/14.png",
    "/img/recruiters/15.png",
    "/img/recruiters/16.png",
    "/img/recruiters/17.png",
    "/img/recruiters/18.png",
  ] as string[],

  // Faculty — index 1-29 (public/img/faculty/)
  faculty: [
    null,
    ...Array.from({ length: 29 }, (_, i): FacultyMember => ({
      name: `Faculty Member ${i + 1}`,
      area_of_interest: "Computer Science",
      photo: `/img/faculty/faculty_${i + 1}.jpg`,
      email: `faculty${i + 1}.cse@charusat.ac.in`,
      profile: "#",
      linkedin: "#",
      web_link: "#",
    })),
  ] as (FacultyMember | null)[],
};
