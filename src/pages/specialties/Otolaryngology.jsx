import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Otolaryngology() {
  const description = `
    Otolaryngology (ENT) focuses on the diagnosis and treatment of conditions
    related to the ear, nose, throat, head, and neck. Services include treatment
    of allergies, sinus disorders, hearing loss, tonsil issues, voice and swallowing
    disorders, ear infections, nasal breathing problems, and head & neck evaluations.
    Our specialists provide both medical and minor procedural care.
  `;

  return (
    <SpecialtyTemplate
      title="Otolaryngology (ENT)"
      description={description}
    />
  );
}
