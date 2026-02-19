// components/home/ContactUs.tsx
// Equivalent of include/contact_us.php

import { data, links } from "@/config/site_data";

export default function ContactUs() {
  return (
    <section id="contact" className="section-contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contact Us</h2>
        </div>

        <div className="contact-grid">
          {/* Address */}
          <div className="contact-block">
            <i className="ion-ios-location-outline contact-icon" aria-hidden="true" />
            <h3>Address</h3>
            <address className="contact-address">{data.contact_address}</address>
          </div>

          {/* Phone */}
          <div className="contact-block">
            <i className="ion-ios-telephone-outline contact-icon" aria-hidden="true" />
            <h3>Phone Number</h3>
            <p>
              <a href={`tel:${data.contact_phone}`}>{data.contact_phone}</a>
            </p>
          </div>

          {/* Email */}
          <div className="contact-block">
            <i className="ion-ios-email-outline contact-icon" aria-hidden="true" />
            <h3>Email</h3>
            <p>
              <a href={`mailto:${data.contact_email}`}>{data.contact_email}</a>
            </p>
          </div>
        </div>
      </div>

      {/* Google Maps embed */}
      <div className="map-wrapper">
        <iframe
          src={links.google_map}
          width="600"
          height="450"
          style={{ border: 0, width: "100%" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Campus Location"
        />
      </div>
    </section>
  );
}
