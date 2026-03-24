import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { HoursMap } from "@/components/hours-map";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Specials } from "@/components/specials";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Specials />
        <HoursMap />
        <About />
        <Testimonials />
      </main>
      <SiteFooter />
    </>
  );
}
