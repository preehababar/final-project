import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Geriatrics() {
  const description = `
    Geriatrics focuses on the unique healthcare needs of older adults.
    This specialty provides comprehensive care for chronic conditions,
    mobility issues, memory impairment, medication management, and overall
    wellness planning to help seniors maintain independence and quality of life.
  `;

  return (
    <SpecialtyTemplate
      title="Geriatrics"
      description={description}
    />
  );
}
