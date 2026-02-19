"use client";
// components/home/Testimonials.tsx
// Equivalent of include/testimonials.php

import { useState } from "react";

const testimonials = [
  {
    text: "My motivation and direction have been greatly influenced by the Department of Computer Science and Engineering. Its programme is influenced by current trends which has helped me develop both my intellectual capacity and my personal skills. The Department regularly plans extracurricular activities and invites us to participate, promoting our general growth. The department's chief torchbearers are the faculties. They constantly support us academically and encourage us to take on difficult tasks. I'm honoured to be a member of such a fantastic organization.",
    image: "/img/AkshayRajput.jpg",
    name: "Akshaykumarsingh Rajput",
    batch: "20CS069",
  },
  {
    text: "I believe that the department provides a strong curriculum that is relevant and challenging. Faculties here supported me well and encouraged me to achieve the best for me. The department provides a good atmosphere for researchers and extends the help in terms of resources, expert guidance and funds. Overall, great to be a part of the Computer Science & Engineering department of CSPIT, CHARUSAT.",
    image: "/img/NitantSadadiwala.jpg",
    name: "Nitant Sadadiwala",
    batch: "Student 2020 Batch",
  },
  {
    text: "As a student of the Computer Science and Engineering Department, CSPIT, I've been satisfied with the courses and resources available to me throughout the program. The courses offered have been challenging and engaging. Department has tried its best to keep the courses relevant and up to date with industry standards. The professors and assistant teachers have done a good job in explaining complex concepts in the most understandable way. The department has provided various online materials including courses to go through. The computer labs are also well maintained with latest software. Thus, looking forward to more future endeavours in this department.",
    image: "/img/ShelinVankawala.jpg",
    name: "Shelin Vankawala",
    batch: "Student 2020 Batch",
  },
  {
    text: "In my view, the curriculum is well-designed and thorough. It has given me a strong foundation in Computer Science principles as they are demanding and interesting. I appreciate the department's efforts to provide multiple resources and opportunities for students to enhance their learning experience. The lab facilities are well-equipped and provide students with access to the latest technologies and software, allowing us to gain hands-on experience in various areas of computer science. Whenever I needed help or guidance, the faculty and staff have always been willing to assist and support me. I'm elated to be part of this department and looking forward to showcase the skills and knowledge I've acquired in my future ventures.",
    image: "/img/MeghalShah.jpg",
    name: "Meghal Shah",
    batch: "Student 2020 Batch",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Testimonials</h2>
        </div>
        <div className="testimonial-card">
          <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
          <div className="testimonial-author">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.image} alt={t.name} className="testimonial-img" />
            <div>
              <h3 className="testimonial-name">{t.name}</h3>
              <h4 className="testimonial-batch">{t.batch}</h4>
            </div>
          </div>
        </div>
        <div className="testimonial-nav">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`t-dot${i === current ? " active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
