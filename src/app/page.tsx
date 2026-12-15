import { HeroSection } from '@/components/sections/hero-section';
import { ReadLabelSection } from '@/components/sections/read-label-section';
import { ProductsSection } from '@/components/sections/products-section';
import { StatementSection } from '@/components/sections/statement-section';
import { ProgressSection } from '@/components/sections/progress-section';
import { FaqSection } from '@/components/sections/faq-section';
import { WaitlistSection } from '@/components/sections/waitlist-section';
import { SITE } from '@/config/site';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <HeroSection />
      <ProductsSection />
      <StatementSection />
      <ReadLabelSection />
      <ProgressSection />
      <FaqSection />
      <WaitlistSection />
    </>
  );
}
