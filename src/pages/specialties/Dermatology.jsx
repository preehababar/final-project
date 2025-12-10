import SpecialtyTemplate from "./SpecialtyTemplate";

export default function Dermatology() {
  const description = `
    Dermatology focuses on skin, hair, and nail health. 
    Our dermatologists diagnose and treat conditions like acne, eczema, psoriasis, and skin infections.
    We also provide skin cancer screenings and cosmetic dermatology services.
  `;

  return <SpecialtyTemplate title="Dermatology" description={description} />;
}
