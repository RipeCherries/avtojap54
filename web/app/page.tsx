import AboutSection from '@/components/about-section';
import ProcessSection from '@/components/process-section';
import AuctionSection from '@/components/auction-section';
import ReviewsSection from '@/components/reviews-section';
import FormSection from '@/components/form-section';
import CalculatorSection from '@/components/calculator-section';

export default function Home() {
  return (
    <>
      <AboutSection />
      <ProcessSection />
      <AuctionSection />
      <CalculatorSection />
      <ReviewsSection />
      <FormSection />
    </>
  );
}
