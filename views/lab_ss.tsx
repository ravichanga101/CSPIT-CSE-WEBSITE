// views/lab_ss.tsx
// Equivalent of lab_ss.php — System Software and OS Lab

import LabSection from "@/components/LabSection";

export default function LabSsPage() {
  return (
    <LabSection title="System Software and OS Lab">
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
            <td>717-B</td>
            <td>System Software and OS Lab</td>
            <td>2016</td>
            <td>
              HP 280 G2, Intel Core i5-6400 CPU, 16 GB DDR4 RAM, 1 TB SATA HDD,
              HP Optical Mouse &amp; Keyboard, HP 18.5″ LED Monitor
            </td>
            <td>24</td>
          </tr>
        </tbody>
      </table>
    </LabSection>
  );
}
