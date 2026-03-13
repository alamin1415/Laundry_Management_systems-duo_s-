import HeroSection from './components/home/hero';
import PricingCard from './components/home/PricingCard';
import ServicesShowcase from './components/home/ServicesShowcase';
import WhyChooseUs from './components/home/WhyChooseUs';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesShowcase />
      <PricingCard />
      <WhyChooseUs />
    </>
  );
}
