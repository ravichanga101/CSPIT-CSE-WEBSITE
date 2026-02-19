// views/lab_aiml.tsx
// Equivalent of lab_aiml.php — Artificial Intelligence & Machine Learning Lab

import LabSection from "@/components/LabSection";

const description =
  "An AI & ML lab featuring 20 Jetson Nano units provided by the Nvidia Academic Hardware Grant Program" +
  "and 03 Xavier kits, offering an extensive platform for AI research. The Jetson Nano units support parallel " +
  "experimentation while the Xavier kits provide robust computational power for resource-intensive tasks. " +
  "This setup fosters innovation and real-world application development in artificial intelligence and machine " +
  "learning. The lab is further bolstered by 03 powerful GPU servers, enabling high-performance training and " +
  "inference for complex deep-learning models.";

interface EquipmentRow {
  particulars: React.ReactNode;
  qty: string | number;
}

const LAB_NO = "638";
const LAB_NAME = "Artificial Intelligence & Machine Learning Lab";
const PURCHASE_YEAR = "2022";

const rows: EquipmentRow[] = [
  {
    particulars: (
      <>
        <strong>Research &amp; Development Server:</strong>
        <ul className="spec-list">
          <li>2 × Intel Xeon 16-Core CPU (dual socket)</li>
          <li>2 × 64 GB DDR4 ECC RAM (128 GB total)</li>
          <li>1 × 2 TB SATA Enterprise HDD</li>
          <li>1 × 240 GB SATA SSD</li>
          <li>NVIDIA RTX A5000 Graphics Card</li>
          <li>Unix / Windows Operating System</li>
          <li>NVLink for A5000 Graphics Card</li>
        </ul>
      </>
    ),
    qty: "03",
  },
  {
    particulars: (
      <>
        <strong>ViewSonic Smart Board:</strong>
        <ul className="spec-list">
          <li>Panel Size: 86″ with 4K Resolution</li>
          <li>Panel Type: TFT LCD Module with DLED Backlight</li>
          <li>Resolution: UHD 3840×2160 (Pixels)</li>
          <li>With OPS i5 / 8 GB RAM / 256 GB SSD / Windows 10 Pro</li>
          <li>Dual OS Support: Android and Windows</li>
        </ul>
      </>
    ),
    qty: "01",
  },
  {
    particulars: (
      <>
        <strong>NVIDIA Jetson Nano 2GB Developer Kit:</strong>
        <ul className="spec-list">
          <li>GPU: 128-core NVIDIA Maxwell</li>
          <li>CPU: Quad-core ARM A57 @ 1.43 GHz</li>
          <li>Memory: 2 GB 64-bit LPDDR4 25.6 GB/s</li>
          <li>Storage: microSD (card not included)</li>
          <li>Video Encode: 4K@30 | 4× 1080p30 | 9× 720p30 (H.264/H.265)</li>
          <li>Connectivity: Gigabit Ethernet, 802.11ac wireless</li>
          <li>Camera: 1× MIPI CSI-2 connector</li>
          <li>Display: HDMI</li>
          <li>USB: 1× USB 3.0 Type-A, 2× USB 2.0 Type-A, 1× USB 2.0 Micro-B</li>
        </ul>
      </>
    ),
    qty: "20",
  },
  {
    particulars: (
      <>
        <strong>Jetson Xavier NX Kit:</strong>
        <ul className="spec-list">
          <li>AI Performance: 21 TOPS</li>
          <li>GPU: 384-core NVIDIA Volta™ with 48 Tensor Cores</li>
          <li>CPU: 6-core NVIDIA Carmel ARMv8.2 64-bit</li>
          <li>Memory: 8 GB 128-bit LPDDR4x</li>
          <li>Storage: 16 GB eMMC 5.1</li>
          <li>PCIe: 1×1 (Gen3) + 1×4 (Gen4), 144 GT/s</li>
          <li>CSI Camera: Up to 6 cameras (24 via virtual channels)</li>
          <li>Display: 2× multi-mode DP 1.4 / eDP 1.4 / HDMI 2.0</li>
          <li>DL Accelerator: 2× NVDLA | Vision Accelerator: 2× PVA</li>
          <li>Networking: 10/100/1000 BASE-T Ethernet</li>
        </ul>
      </>
    ),
    qty: "03",
  },
  {
    particulars: (
      <>
        <strong>HP Desktop 400 G2 MT:</strong>
        <ul className="spec-list">
          <li>Intel Core i7 4th Gen</li>
          <li>16 GB DDR3 RAM</li>
          <li>1 TB HDD</li>
          <li>24″ LED Display</li>
          <li>Keyboard + Mouse</li>
        </ul>
      </>
    ),
    qty: "22",
  },
  {
    particulars: (
      <>
        <strong>Lenovo Desktop (ThinkCentre):</strong>
        <ul className="spec-list">
          <li>Intel Core i7-1260P Processor</li>
          <li>16 GB DDR4 RAM</li>
          <li>1 TB G4p SSD</li>
          <li>720P HD Camera</li>
          <li>Intel® Iris® Xe Graphics</li>
          <li>23.8″ FHD Monitor</li>
        </ul>
      </>
    ),
    qty: "30",
  },
];

export default function LabAimlPage() {
  return (
    <LabSection title={LAB_NAME} description={description}>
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
          {rows.map((row, i) => (
            <tr key={i}>
              {/* Span lab metadata across all equipment rows */}
              {i === 0 && (
                <>
                  <td rowSpan={rows.length}>{LAB_NO}</td>
                  <td rowSpan={rows.length}>{LAB_NAME}</td>
                  <td rowSpan={rows.length}>{PURCHASE_YEAR}</td>
                </>
              )}
              <td>{row.particulars}</td>
              <td>{row.qty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </LabSection>
  );
}
