import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Neurology() {
  const description = `
    Neurology focuses on disorders of the brain, spinal cord, and nervous system.
    Neurologists diagnose and manage conditions such as migraines, seizures,
    neuropathy, stroke, multiple sclerosis, Parkinson’s disease, and memory disorders.
    Comprehensive neurological evaluations and long-term care management are provided.
  `;

  return (
    <SpecialtyTemplate
      title="Neurology"
      description={description}
    />
  );
}
