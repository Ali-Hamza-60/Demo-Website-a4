import PageTransition from '../components/layout/PageTransition';
import HeroSection from '../components/home/HeroSection';
import BrandMarquee from '../components/home/BrandMarquee';
import FeatureShowcase from '../components/home/FeatureShowcase';
import FeaturedProducts from '../components/home/FeaturedProducts';
import CTABanner from '../components/home/CTABanner';

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <BrandMarquee />
      <FeatureShowcase />
      <FeaturedProducts />
      <CTABanner />
    </PageTransition>
  );
}
