import SpecialtyTemplate from "./SpecialtyTemplate";

export default function InfectiousDisease() {
  const description = `
    Infectious Disease specialists diagnose, treat, and prevent infections 
    caused by bacteria, viruses, fungi, and parasites. This includes conditions 
    such as HIV/AIDS, tuberculosis, hepatitis, respiratory infections, and 
    complex wound infections. Care focuses on evaluation, targeted treatments, 
    antibiotic management, and preventive strategies.
  `;

  return (
    <SpecialtyTemplate
      title="Infectious Disease"
      description={description}
    />
  );
}
