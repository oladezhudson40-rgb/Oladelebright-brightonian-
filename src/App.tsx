import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BeforeAfterSection} from './components/BeforeAfterSection';
import {ContactSection} from './components/ContactSection';
import {FaqSection} from './components/FaqSection';
import {FixedContactBar} from './components/FixedContactBar';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PortfolioSection} from './components/PortfolioSection';
import {ProcessSection} from './components/ProcessSection';
import {ServicesSection} from './components/ServicesSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {type ServiceId, SITE_CONFIG} from './data/siteContent';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId>(
    SITE_CONFIG.serviceOptions[0]
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection onSelectServiceForQuote={setSelectedService} />
        <BeforeAfterSection />
        <ProcessSection />
        <TestimonialsSection />
        <AboutSection />
        <FaqSection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
      <FixedContactBar />
    </div>
  );
}
