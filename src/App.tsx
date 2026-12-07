import Navbar from "./components/navbar";
import Footer from "./components/footer";

import HeroSection from "./sections/herosections";
import StatsSection from "./sections/statssection";
import FeaturesSection from "./sections/featuressection";
import AppSection from "./sections/appsection";
import AboutSection from "./sections/aboutsection";
import TeamSection from "./sections/teamsection";
import Faq from "./sections/faq";

function App() {
  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <AppSection />
        <AboutSection />
        <TeamSection />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}

export default App;
