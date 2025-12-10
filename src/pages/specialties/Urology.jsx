import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Urology() {
  const description = `
    Urology focuses on the diagnosis and treatment of conditions affecting the
    urinary tract in both men and women, as well as the male reproductive system.
    Services include kidney and bladder care, urinary incontinence treatment,
    prostate health, erectile dysfunction evaluation, and management of
    urinary tract infections and stones.
  `;

  return (
    <SpecialtyTemplate
      title="Urology"
      description={description}
    />
  );
}
