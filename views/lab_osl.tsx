// views/lab_osl.tsx
// Equivalent of lab_osl.php — Open Source Lab (631)
// Note: This view has identical data to lab_mwd.php in the original PHP.
// Consider consolidating into one view if the lab is the same physical lab.

import LabSection from "@/components/LabSection";

const specs = [
  "16 GB DDR4-3200 MHz",
  "12th Generation Intel® Core™ i5 processor",
  "Integrated Intel UHD Graphics",
  "1 TB 7200 RPM SATA HDD",
  "23.8 inch diagonal IPS widescreen WLED backlit anti-glare LCD (1920×1080)",
  "Wi-Fi 6 and Bluetooth 5 Connectivity",
];

export default function LabOslPage() {
  return (
    <LabSection title="Open Source Lab">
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
            <td>631</td>
            <td>Open Source Lab</td>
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
