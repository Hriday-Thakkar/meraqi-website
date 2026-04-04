import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutMeraqi from '@/components/AboutMeraqi';
import TheProblem from '@/components/TheProblem';
import IntroducingTAM from '@/components/IntroducingTAM';
import HowTAMWorks from '@/components/HowTAMWorks';
import TAMCapabilities from '@/components/TAMCapabilities';
import WhyDifferent from '@/components/WhyDifferent';
import UseCases from '@/components/UseCases';
import Vision from '@/components/Vision';
import Founders from '@/components/Founders';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AboutMeraqi />
      <TheProblem />
      <IntroducingTAM />
      <HowTAMWorks />
      <TAMCapabilities />
      <WhyDifferent />
      <UseCases />
      <Vision />
      <Founders />
      <Contact />
      <Footer />
    </main>
  );
}
