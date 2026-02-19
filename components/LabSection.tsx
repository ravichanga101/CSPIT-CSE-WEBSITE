// components/LabSection.tsx
// Wrapper for every lab view — replaces the repeated <section> boilerplate

interface LabSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function LabSection({ title, description, children }: LabSectionProps) {
  return (
    <section className="lab-section">
      <div className="container">
        <div className="section-header">
          <h2 className="lab-title">{title}</h2>
          {description && <p className="lab-description">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
