import { NavBar } from '@/components/NavBar';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Highlights } from '@/components/Highlights';
import { Features } from '@/components/Features';
import { HowItWorks } from '@/components/HowItWorks';
import { Categories } from '@/components/Categories';
import { Testimonials } from '@/components/Testimonials';
import { Faq } from '@/components/Faq';
import { DownloadCta } from '@/components/DownloadCta';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Marquee />
        <Highlights />
        <Features />
        <HowItWorks />
        <Categories />
        <Testimonials />
        <Faq />
        <DownloadCta />
      </main>
      <Footer />
    </>
  );
}
