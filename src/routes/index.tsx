import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contacts } from "@/components/site/Contacts";
import { Features } from "@/components/site/Features";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { MenuSection } from "@/components/site/MenuSection";
import { Reservation } from "@/components/site/Reservation";
import { LanguageProvider } from "@/i18n/LanguageProvider";

const TITLE = "VERANDA — ресторан сучасної української кухні у Вінниці";
const DESCRIPTION =
  "Ресторан VERANDA у Вінниці: сезонна українська кухня, затишна атмосфера та літня тераса. Меню, галерея та онлайн-бронювання столика.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "restaurant" },
      { property: "og:locale", content: "uk_UA" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Gallery />
        <Features />
        <Reservation />
        <Contacts />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
