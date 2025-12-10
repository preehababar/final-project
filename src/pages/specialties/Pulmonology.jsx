import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Pulmonology() {
  const description = `
    Pulmonology specializes in the diagnosis and treatment of lung and respiratory
    conditions. Services include management of asthma, COPD, pneumonia, sleep
    apnea, chronic cough, interstitial lung disease, and pulmonary function
    testing. Our pulmonologists provide both preventive care and advanced
    treatments for respiratory health.
  `;

  return (
    <SpecialtyTemplate
      title="Pulmonology"
      description={description}
    />
  );
}
