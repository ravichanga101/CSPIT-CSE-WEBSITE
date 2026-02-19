// components/home/Gallery.tsx
// Equivalent of include/gallery.php

import { links } from "@/config/site_data";

// Slice off the empty index-0 placeholder, get 8 images
const images = links.gallery.slice(1);

export default function Gallery() {
  return (
    <section id="portfolio" className="section-gallery">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Gallery</h2>
        </div>
      </div>
      <div className="gallery-grid">
        {images.map((src, i) => (
          <a
            key={i}
            href={src}
            className="gallery-item"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Gallery image ${i + 1}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`Gallery ${i + 1}`} className="gallery-img" />
            <div className="gallery-overlay" />
          </a>
        ))}
      </div>
    </section>
  );
}
