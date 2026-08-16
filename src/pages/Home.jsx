import Hero from '../components/home/Hero';
import TrustStrip from '../components/home/TrustStrip';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Categories from '../components/home/Categories';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FeaturedPromo from '../components/home/FeaturedPromo';
import HowItWorks from '../components/home/HowItWorks';
import Stats from '../components/home/Stats';
import Testimonials from '../components/home/Testimonials';
import FAQPreview from '../components/home/FAQPreview';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <FeaturedProducts />
      <Categories />
      <WhyChooseUs />
      <FeaturedPromo />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <FAQPreview />
      <CTASection />
    </main>
  );
}
