// views/lab_acl.tsx
// Equivalent of lab_acl.php — Advanced Computing Lab

import LabSection from "@/components/LabSection";

const specs = [
  "16 GB DDR4-3200 MHz",
  "12th Generation Intel® Core™ i5 processor",
  "Integrated Intel UHD Graphics",
  "1 TB 7200 RPM SATA HDD",
  "23.8 inch diagonal IPS widescreen WLED backlit anti-glare LCD (1920×1080)",
  "Wi-Fi 6 and Bluetooth 5 Connectivity",
];

export default function LabAclPage() {
  return (
    <LabSection title="Advanced Computing Lab">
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
            <td>634</td>
            <td>Advanced Computing Lab</td>
            <td>2022</td>
            <td>
              <ul className="spec-list">
                {specs.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </td>
            <td>24</td>
          </tr>
        </tbody>
      </table>
    </LabSection>
  );
}
