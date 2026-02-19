// components/home/Certifications.tsx
// Equivalent of include/certifications.php

import Image from "next/image";

const certifications = [
  {
    logo: "/img/certifications/redhat.png",
    alt: "Red Hat",
    contact: "Prof. Hemang Thakar",
    email: "hemangthakar.cse@charusat.ac.in",
  },
  {
    logo: "/img/certifications/microsoft.png",
    alt: "Microsoft",
    contact: "Prof. Dharmendrasinh Rathod",
    email: "dharmendrarathod.cse@charusat.ac.in",
  },
  {
    logo: "/img/certifications/cisco.png",
    alt: "Cisco",
    contact: "Prof. Abhishek Patel",
    email: "abhishekpatel.cse@charusat.ac.in",
  },
  {
    logo: "/img/certifications/oracle.png",
    alt: "Oracle",
    contact: "Prof. Vidisha Pradhan",
    email: "vidishapradhan.cse@charusat.ac.in",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section-certifications">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Industry Recognized Certification Courses</h2>
        </div>
        <div className="cert-list">
          {certifications.map(({ logo, alt, contact, email }) => (
            <div key={alt} className="cert-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt={alt} className="cert-logo" />
              <span className="cert-contact">
                {contact} (
                <a href={`mailto:${email}`}>{email}</a>)
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
