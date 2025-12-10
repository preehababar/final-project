import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Gastroenterology() {
  const description = `
    Gastroenterology focuses on diagnosing and treating conditions related to the digestive system,
    including the stomach, intestines, liver, and pancreas. Common care includes endoscopies, colonoscopies,
    acid reflux treatment, IBS management, and liver disease evaluation.
  `;

  return (
    <SpecialtyTemplate
      title="Gastroenterology"
      description={description}
    />
  );
}
