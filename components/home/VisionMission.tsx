"use client";
// components/home/VisionMission.tsx
// Equivalent of include/vision_mission.php
// Modal state is driven BOTH by inline buttons AND by MainMenu nav links
// (via custom "open-modal" browser events from lib/modalEvents.ts)

import { useState, useEffect } from "react";
import { data } from "@/config/site_data";
import { onOpenModal, type ModalKey } from "@/lib/modalEvents";

const peos = [
  {
    label: "Program Objective 1",
    text: "To prepare the student(s) for a successful career as a technocrat.",
  },
  {
    label: "Program Objective 2",
    text: "To create an ambience where the students will get the opportunity to become excellent working professionals.",
  },
  {
    label: "Program Objective 3",
    text: "To provide continued professional development and lifelong learning throughout their career to inculcate strong teamwork and ready young minds for tangible contributions to the society.",
  },
];

const pos = [
  { title: "Engineering knowledge", text: "Apply knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems." },
  { title: "Problem analysis", text: "Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences." },
  { title: "Design/development of solutions", text: "Design solutions for complex engineering problems and design system components or processes that meet specified needs with appropriate consideration for public health and safety, and the cultural, societal, and environmental considerations." },
  { title: "Conduct investigations of complex problems", text: "Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions." },
  { title: "Modern tool usage", text: "Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of the limitations." },
  { title: "The engineer and society", text: "Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice." },
  { title: "Environment and sustainability", text: "Understand the impact of the professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development." },
  { title: "Ethics", text: "Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice." },
  { title: "Individual and team work", text: "Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings." },
  { title: "Communication", text: "Communicate effectively on complex engineering activities with the engineering community and with society at large, such as being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions." },
  { title: "Project management and finance", text: "Demonstrate knowledge and understanding of the engineering and management principles and apply these to one's own work, as a member and leader in a team, to manage projects and in multidisciplinary environments." },
  { title: "Life-long learning", text: "Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change." },
];

const psos = [
  {
    label: "PSO 1",
    text: "To instill analytical, technical and ethical skills required to identify optimized IT solutions for complex problems by applying critical and computational thinking.",
  },
  {
    label: "PSO 2",
    text: "To undergo appropriate research and use innovative technologies for designing IT based solutions that meet specified needs with appropriate consideration for public health and safety, cultural, societal, and environmental benefits.",
  },
];

const modalTitles: Record<ModalKey, string> = {
  peos: "Program Education Objectives (PEOs)",
  pos:  "Program Outcomes (POs)",
  psos: "Program Specific Outcomes (PSOs)",
};

export default function VisionMission() {
  const [modal, setModal] = useState<ModalKey | null>(null);

  // Listen for modal open events fired from MainMenu nav links
  useEffect(() => {
    const unsub = onOpenModal((key) => setModal(key));
    return unsub;
  }, []);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <section id="services" className="section-vision-mission">
        <div className="container">
          <div className="vm-grid">
            {/* Vision */}
            <div id="vision" className="vm-card">
              <div className="vm-icon">
                <i className="fa fa-eye" aria-hidden="true" />
              </div>
              <h4 className="vm-heading">Vision</h4>
              <p className="vm-text">
                <em>{data.vision}</em>
              </p>
            </div>

            {/* Mission */}
            <div id="mission" className="vm-card">
              <div className="vm-icon">
                <i className="fa fa-line-chart" aria-hidden="true" />
              </div>
              <h4 className="vm-heading">Mission</h4>
              <p className="vm-text">
                <em>{data.mission}</em>
              </p>
            </div>
          </div>

          {/* Inline buttons — also open the modals */}
          <div className="vm-modal-buttons">
            <button className="btn-modal" onClick={() => setModal("peos")}>
              Program Education Objectives (PEOs)
            </button>
            <button className="btn-modal" onClick={() => setModal("pos")}>
              Program Outcomes (POs)
            </button>
            <button className="btn-modal" onClick={() => setModal("psos")}>
              Program Specific Outcomes (PSOs)
            </button>
          </div>
        </div>
      </section>

      {/* ── Modal ── */}
      {modal && (
        <div
          className="modal-backdrop"
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={modalTitles[modal]}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-box-header">
              <h4>{modalTitles[modal]}</h4>
              <button
                className="modal-close"
                onClick={() => setModal(null)}
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <div className="modal-box-body">
              {modal === "peos" && (
                <ul className="modal-list">
                  {peos.map(({ label, text }) => (
                    <li key={label}>
                      <strong>{label}</strong>
                      <p>{text}</p>
                    </li>
                  ))}
                </ul>
              )}

              {modal === "pos" && (
                <ol className="modal-list">
                  {pos.map(({ title, text }) => (
                    <li key={title}>
                      <strong>{title}:</strong> {text}
                    </li>
                  ))}
                </ol>
              )}

              {modal === "psos" && (
                <ul className="modal-list">
                  {psos.map(({ label, text }) => (
                    <li key={label}>
                      <strong>{label}</strong>
                      <p>{text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
