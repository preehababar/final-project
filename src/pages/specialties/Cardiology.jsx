// src/pages/specialties/Cardiology.jsx
import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Cardiology() {
  const description = `
    Cardiology focuses on the diagnosis, treatment, and prevention of heart-related conditions.
    Our cardiologists provide comprehensive services including heart checkups, ECG, echocardiography,
    stress tests, and management of hypertension, arrhythmias, and coronary artery disease.
    We emphasize preventive care and lifestyle counseling to maintain optimal heart health.
  `;

  return <SpecialtyTemplate title="Cardiology" description={description} />;
}
