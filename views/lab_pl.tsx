// views/lab_pl.tsx
// Equivalent of lab_pl.php — Programming Lab (636, BYOD facility)

import LabSection from "@/components/LabSection";

const specs = [
  "Panel Size: 75″ with 4K Resolution",
  "Panel Type: TFT LCD Module with DLED Backlight",
  "Resolution: UHD 3840×2160 (Pixels)",
  "With OPS i5 / 8 GB RAM / 256 GB SSD / Windows 10 Pro",
  "Dual Operating System Support: Android and Windows",
  "Wi-Fi connection with 20 Mbps speed",
];

export default function LabPlPage() {
  return (
    <LabSection title="Programming Lab">
      <table className="lab-table">
        <thead>
          <tr>
            <th>LAB NO</th>
            <th>LAB NAME</th>
            <th>PURCHASE YEAR</th>
            <th>PARTICULAR</th>
            <th>QTY</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>636</td>
            <td>Programming Lab</td>
            <td>2022</td>
            <td>
              <ul className="spec-list">
                {specs.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </td>
            <td>BYOD Facility</td>
          </tr>
        </tbody>
      </table>
    </LabSection>
  );
}
