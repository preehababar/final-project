import SpecialtyTemplate from "./SpecialtyTemplate";

export default function ObstetricsGynecology() {
  const description = `
    Obstetrics and Gynecology (OB/GYN) focuses on women's reproductive health,
    pregnancy, childbirth, fertility evaluation, hormonal conditions,
    menopause management, and preventive screenings. Our OB/GYN specialists
    provide comprehensive care for women at every stage of life.
  `;

  return (
    <SpecialtyTemplate
      title="Obstetrics & Gynecology"
      description={description}
    />
  );
}
