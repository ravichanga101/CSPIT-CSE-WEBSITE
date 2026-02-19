"use client";
// components/home/HomeSlider.tsx
// Equivalent of include/home_slider.php

import { useState, useEffect } from "react";

const slides = [
  "/img/intro-carousel/CHARUSAT_GATE.webp",
  "/img/intro-carousel/1.webp",
  "/img/intro-carousel/about-us-bg.webp",
];

export default function HomeSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((c) => (c + 1) % slides.length),
      2000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="intro" className="intro-slider">
      {slides.map((src, i) => (
        <div
          key={src}
          className={`slider-item${i === current ? " active" : ""}`}
          style={{ backgroundImage: `url('${src}')` }}
          aria-hidden={i !== current}
        />
      ))}
      <div className="slider-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`slider-dot${i === current ? " active" : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
