import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Anesthesiology() {
  const description = `
    Anesthesiology focuses on providing anesthesia care before, during, and after
    surgical procedures. Anesthesiologists manage pain control, monitor vital signs,
    ensure patient safety during surgery, and provide postoperative pain management
    and critical care support.
  `;

  return (
    <SpecialtyTemplate
      title="Anesthesiology"
      description={description}
    />
  );
}
