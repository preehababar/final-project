import SpecialtyTemplate from "./SpecialtyTemplate";

export default function VascularSurgery() {
  const description = `
    Vascular Surgery focuses on the diagnosis and treatment of diseases affecting
    the blood vessels, including arteries, veins, and lymphatic system. Care
    includes management of peripheral artery disease, aneurysms, varicose veins,
    carotid artery disease, and minimally invasive procedures to improve
    circulation and prevent complications.
  `;

  return (
    <SpecialtyTemplate
      title="Vascular Surgery"
      description={description}
    />
  );
}
