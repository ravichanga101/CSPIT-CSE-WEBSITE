// views/s_feedback.tsx
// Equivalent of s_feedback.php_arch — Structured Feedback: Review of Syllabus

import LabSection from "@/components/LabSection";

const feedbackLinks = [
  {
    srNo: 1,
    label: "Academic Peers Feedback",
    href: "/cspit/ce/files/feedback/Academic_Peers_Feedback.pdf",
  },
  {
    srNo: 2,
    label: "Stakeholders Feedback on Curriculum",
    href: "/cspit/ce/files/feedback/Stackholders_Feedback_on_curriculum.pdf",
  },
  {
    srNo: 3,
    label: "Alumni Feedback on Vision & Mission",
    href: "/cspit/ce/files/feedback/Alumni_feedback_on_Vision_Mission.pdf",
  },
  {
    srNo: 4,
    label: "Teachers Feedback",
    href: "/cspit/ce/files/feedback/Teachers_Feedback.pdf",
  },
  {
    srNo: 5,
    label: "Alumni Feedback on Curriculum 2019-20",
    href: "/cspit/ce/files/feedback/Alumni_Feedback_on_curriculum_2019-20.pdf",
  },
];

export default function SFeedbackPage() {
  return (
    <LabSection title="Structured Feedback — Review of Syllabus">
      <table className="lab-table">
        <thead>
          <tr>
            <th>Sr. No</th>
            <th>Feedback List</th>
          </tr>
        </thead>
        <tbody>
          {feedbackLinks.map(({ srNo, label, href }) => (
            <tr key={srNo}>
              <td>{srNo}.</td>
              <td>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </LabSection>
  );
}
