import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustAndQuickAnswer } from './components/TrustAndQuickAnswer';
import { SituationSelector } from './components/SituationSelector';
import { ServicesBento } from './components/ServicesBento';
import { HowItWorks } from './components/HowItWorks';
import { WhyChooseUs } from './components/WhyChooseUs';
import { PricingSection } from './components/PricingSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ReviewsAndChecklist } from './components/ReviewsAndChecklist';
import { FaqSection } from './components/FaqSection';
import { ConversionForm } from './components/ConversionForm';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import {
  DEFAULT_HERO_SUBHEAD,
  getHeroSubheadForService,
  parseServiceQuery,
} from './utils/dispatch';

export default function App() {
  const [heroSubhead, setHeroSubhead] = useState<string>(DEFAULT_HERO_SUBHEAD);

  // Ad message-match: whitelist-validated ?service= query param (plain text only)
  useEffect(() => {
    const matchedService = parseServiceQuery(window.location.search);
    setHeroSubhead(getHeroSubheadForService(matchedService));
  }, []);

  // Subtle scroll-reveal observer (disabled completely under prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const targets = document.querySelectorAll<HTMLElement>('.reveal-item');
    if (targets.length === 0) {
      return;
    }

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--navy-deep)] text-[var(--white)]">
      <Header />
      <main id="main-content">
        <HeroSection subhead={heroSubhead} />
        <TrustAndQuickAnswer />
        <SituationSelector />
        <ServicesBento />
        <HowItWorks />
        <WhyChooseUs />
        <PricingSection />
        <ServiceAreaSection />
        <ReviewsAndChecklist />
        <FaqSection />
        <ConversionForm />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
