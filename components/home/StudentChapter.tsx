// components/home/StudentChapter.tsx
// Equivalent of include/student_chapter.php

const chapters = [
  { logo: "/img/logo/ieee.jpg", name: "IEEE", members: "60+", events: "50+" },
  { logo: "/img/logo/acm.png", name: "ACM", members: "50+", events: "35+" },
  { logo: "/img/logo/csi.png", name: "CSI", members: "100+", events: "50+" },
  { logo: "/img/logo/nptel.png", name: "NPTEL", members: "500+", events: null },
  {
    logo: "/img/logo/cropped-bbn-logo.png",
    name: "BBN",
    members: "15+",
    events: null,
  },
];

export default function StudentChapter() {
  return (
    <section id="student-chapters" className="section-chapters">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Student's Chapters</h2>
        </div>
        <div className="chapters-grid">
          {chapters.map(({ logo, name, members, events }) => (
            <div key={name} className="chapter-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt={name} className="chapter-logo" />
              <p className="chapter-stats">
                <strong>Total Members:</strong> {members}
                {events && (
                  <>
                    <br />
                    <strong>Total Events:</strong> {events}
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
