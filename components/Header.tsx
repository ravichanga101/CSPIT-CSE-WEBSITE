// components/Header.tsx
// Equivalent of include/header.php (the visible topbar + logo section)
// The <head> HTML shell is handled by app/layout.tsx
// The <nav> is in components/MainMenu.tsx

import { data } from "@/config/site_data";

export default function Header() {
  return (
    <>
      {/* Admission Modal — originally in header.php */}
      <div
        className="modal right fade"
        id="myModal2"
        tabIndex={-1}
        role="dialog"
        aria-labelledby="myModalLabel2"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
             
            </div>
            <div className="modal-body">
              {/* NoPaperForms widget — keep data-w token from original */}
              <div
                className="npf_wgts"
                data-height="510px"
                data-w="597831ba0d2e61c094e77bb4aaab1d22"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Top Bar */}
      <section id="topbar" className="topbar">
        <div className="container topbar-inner">
          <div className="contact-info">
            <i className="fa fa-envelope-o" />
            <a href={`mailto:${data.contact_email}`}>{data.contact_email}</a>
            &nbsp;
            <i className="fa fa-phone" />
            {data.contact_phone} |&nbsp;
            <i className="fa fa-download" />
            <a href="/files/CSE_brochure.pdf" target="_blank"> Brochure |</a>
            &nbsp;
            <a
              href="files/EVEN SEM Academic Calendar 2025 - 2026 (Dec-Jan - June).pdf"
              target="_blank"
            >
              Academic Calendar |
            </a>
            &nbsp;
            <a
              href="https://drive.google.com/drive/folders/1lroaFy9M2O45gpe7YOsFbJKc1sMsdH50?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Syllabus |
            </a>
            &nbsp;
            <a
              href="https://scpit.knimbus.com/portal/v2/custom/questions"
              target="_blank"
              rel="noopener noreferrer"
            >
              Question Papers |
            </a>
          </div>
          <div className="social-links">
            <a
              href="https://www.facebook.com/profile.php?id=100080061491917"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="fa fa-facebook" />
            </a>
            <a href="#" aria-label="Twitter">
              <i className="fa fa-twitter" />
            </a>
            <a
              href="https://www.instagram.com/cse_cspit?igsh=cWNpbXdlaDZzb2I3"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fa fa-instagram" />
            </a>
            <a href="#" aria-label="Skype">
              <i className="fa fa-skype" />
            </a>
            <a
              href="https://www.linkedin.com/in/cspit-cse/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fa fa-linkedin" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
