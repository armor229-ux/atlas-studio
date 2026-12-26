import { readFileSync } from "fs";
import { join } from "path";
import Header from "@/components/Header";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import ProductFeatures from "@/components/ProductFeatures";
import CustomerQuotes from "@/components/CustomerQuotes";
import Statement from "@/components/Statement";
import Services from "@/components/Services";
import ProductUSP from "@/components/ProductUSP";
import Integration from "@/components/Integration";
import Faq from "@/components/Faq";
import FooterCTA from "@/components/FooterCTA";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Scrollbar from "@/components/Scrollbar";
import CursorDot from "@/components/CursorDot";
import CookieConsent from "@/components/CookieConsent";
import { LocaleProvider } from "@/lib/i18n";
import { DICTS, type Locale } from "@/lib/dicts";

const readSvg = (name: string) =>
  readFileSync(join(process.cwd(), "public", "assets", "img", name), "utf8");

const FOOTER_LOGO_SVG = readSvg("atlas-logo-official-white.svg");

const INTEGRATION_GRAPHICS = [
  "svg-int-0.svg",
  "svg-int-1.svg",
  "svg-int-2.svg",
  "svg-int-3.svg",
  "svg-int-4.svg",
].map(readSvg);

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <Loader />
      <a className="skipLink" href="#main">
        {DICTS[locale].skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <ProductFeatures />
        <CustomerQuotes />
        <Statement />
        <Services />
        <ProductUSP />
        <Integration graphics={INTEGRATION_GRAPHICS} />
        <Faq />
        <FooterCTA />
        <ContactForm />
      </main>
      <Footer logoSvg={FOOTER_LOGO_SVG} />
      <Scrollbar />
      <CursorDot />
      <CookieConsent />
    </LocaleProvider>
  );
}
