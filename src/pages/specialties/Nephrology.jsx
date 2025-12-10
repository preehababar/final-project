import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Nephrology() {
  const description = `
    Nephrology focuses on diagnosing and treating kidney-related diseases.
    Specialists manage chronic kidney disease, kidney stones, electrolyte
    imbalances, hypertension, and acute kidney injury. Care includes
    long-term monitoring, dialysis planning, and preventive kidney care.
  `;

  return (
    <SpecialtyTemplate
      title="Nephrology"
      description={description}
    />
  );
}
