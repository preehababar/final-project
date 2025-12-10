import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

// Specialty pages
import Cardiology from "./pages/specialties/Cardiology";
import Dermatology from "./pages/specialties/Dermatology";
import Endocrinology from "./pages/specialties/Endocrinology";
import Gastroenterology from "./pages/specialties/Gastroenterology";
import Geriatrics from "./pages/specialties/Geriatrics";
import InfectiousDisease from "./pages/specialties/InfectiousDisease";
import Nephrology from "./pages/specialties/Nephrology";
import Neurology from "./pages/specialties/Neurology";
import ObstetricsGynecology from "./pages/specialties/ObstetricsGynecology";
import OncologyHematology from "./pages/specialties/OncologyHematology";
import OrthopedicSurgery from "./pages/specialties/OrthopedicSurgery";
import Otolaryngology from "./pages/specialties/Otolaryngology";
import Pulmonology from "./pages/specialties/Pulmonology";
import Rheumatology from "./pages/specialties/Rheumatology";
import Urology from "./pages/specialties/Urology";
import VascularSurgery from "./pages/specialties/VascularSurgery";
import Anesthesiology from "./pages/specialties/Anesthesiology";
import DrSarahThompson from "./pages/providers/DrSarahThompson";
import DrMichaelLee from "./pages/providers/DrMichaelLee";
import DrPriyaPatel from "./pages/providers/DrPriyaPatel";
import ThankYou from "./pages/ThankYou";
// ...add more as needed

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/thank-you" element={<ThankYou />} />


        {/* Specialty routes */}
        <Route path="/cardiology" element={<Cardiology />} />
        <Route path="/dermatology" element={<Dermatology />} />
        <Route path="/endocrinology" element={<Endocrinology />} />
        <Route path="/gastroenterology" element={<Gastroenterology />} />
        <Route path="/Geriatrics" element={<Geriatrics />} />
        <Route path="/InfectiousDisease" element={<InfectiousDisease />} />
        <Route path="/Nephrology" element={<Nephrology />} />
        <Route path="/Neurology" element={<Neurology />} />
        <Route path="/ObstetricsGynecology" element={<ObstetricsGynecology />} />
        <Route path="/OncologyHematology" element={<OncologyHematology />} />
        <Route path="/OrthopedicSurgery" element={<OrthopedicSurgery />} />
        <Route path="/Otolaryngology" element={<Otolaryngology />} />
        <Route path="/Pulmonology" element={<Pulmonology />} />
        <Route path="/Rheumatology" element={<Rheumatology />} />
        <Route path="/Urology" element={<Urology />} />
        <Route path="/VascularSurgery" element={<VascularSurgery />} />
        <Route path="/Anesthesiology" element={<Anesthesiology />} />
        <Route path="/providers/dr-sarah-thompson" element={<DrSarahThompson />} />
  <Route path="/providers/dr-michael-lee" element={<DrMichaelLee />} />
    <Route path="/providers/dr-priya-patel" element={<DrPriyaPatel />} />

        {/* Add other specialties here */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
