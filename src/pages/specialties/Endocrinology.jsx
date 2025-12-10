import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Endocrinology() {
  const description = `
    Endocrinology focuses on hormone-related disorders including diabetes, thyroid problems,
    adrenal disorders, and metabolic issues. Our endocrinologists provide diagnosis, treatment,
    and ongoing management with a focus on personalized care.
  `;

  return <SpecialtyTemplate title="Endocrinology" description={description} />;
}
