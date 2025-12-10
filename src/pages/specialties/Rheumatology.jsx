import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Rheumatology() {
  const description = `
    Rheumatology focuses on the diagnosis and management of musculoskeletal
    and autoimmune conditions, including arthritis, lupus, gout, fibromyalgia,
    vasculitis, and other inflammatory disorders. Rheumatologists provide
    comprehensive evaluation, long-term care planning, medication management,
    and patient education to improve quality of life.
  `;

  return (
    <SpecialtyTemplate
      title="Rheumatology"
      description={description}
    />
  );
}
