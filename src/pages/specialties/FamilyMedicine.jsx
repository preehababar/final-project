import SpecialtyTemplate from "./SpecialtyTemplate";

export default function FamilyMedicine() {
  const description = `
    Family Medicine provides comprehensive primary care for patients of all ages.
    Our physicians focus on preventive care, chronic disease management, routine checkups,
    vaccinations, and patient education to maintain overall health for the whole family.
  `;

  return <SpecialtyTemplate title="Family Medicine" description={description} />;
}
