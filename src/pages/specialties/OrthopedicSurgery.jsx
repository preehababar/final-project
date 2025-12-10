import SpecialtyTemplate from "./SpecialtyTemplate";

export default function OrthopedicSurgery() {
  const description = `
    Orthopedic Surgery focuses on the diagnosis, treatment, and correction
    of musculoskeletal conditions involving bones, joints, ligaments, muscles,
    and tendons. Services include fracture care, arthritis management,
    joint replacement evaluation, sports injury treatment, and rehabilitation
    guidance to restore mobility and reduce pain.
  `;

  return (
    <SpecialtyTemplate
      title="Orthopedic Surgery"
      description={description}
    />
  );
}
