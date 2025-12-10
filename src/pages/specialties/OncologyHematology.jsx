import SpecialtyTemplate from "./SpecialtyTemplate";

export default function OncologyHematology() {
  const description = `
    Oncology and Hematology specializes in diagnosing and treating cancers,
    blood disorders, anemia, clotting conditions, and immune system
    abnormalities. Our specialists provide advanced screenings, chemotherapy
    management, infusion care, and long-term monitoring.
  `;

  return (
    <SpecialtyTemplate
      title="Oncology & Hematology"
      description={description}
    />
  );
}
  