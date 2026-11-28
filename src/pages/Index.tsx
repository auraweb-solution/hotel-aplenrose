import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { BrandingSection } from '@/components/BrandingSection';
import { BookingSection } from '@/components/BookingSection';
import { PaymentsSection } from '@/components/PaymentsSection';
import { ComplianceSection } from '@/components/ComplianceSection';
import { ProcessSection } from '@/components/ProcessSection';
import { FaqSection } from '@/components/FaqSection';
import { ContactSection } from '@/components/ContactSection';
import { PricingSection } from '@/components/PricingSection';
import { Footer } from '@/components/Footer';
import { PartnersSection } from '@/components/PartnersSection';
import { PlatformGuideSection } from '@/components/PlatformGuideSection';
import { PropertyTypesSection } from '@/components/PropertyTypesSection';

export default function Index() {
  return (
    <div data-ev-id="ev_537e75e36a" className="aura-dark min-h-screen bg-background font-sans text-ink antialiased">
			<a data-ev-id="ev_b0e7c15fa0"
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-white">
        
				Zum Inhalt springen
			</a>
			<Header />
			<main data-ev-id="ev_b3b78c98f5" id="main">
				<Hero />
				<PartnersSection />
				<PropertyTypesSection />
				<PlatformGuideSection />
        <BrandingSection />
				<BookingSection />
				<PaymentsSection />
				<ComplianceSection />
				<ProcessSection />
				<PricingSection />
				<FaqSection />
				<ContactSection />
			</main>
			<Footer />
		</div>);

}