import ArticleSection from "@/components/ArticleSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MobileCallButton from "@/components/MobileCallButton";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Lawn Care Services Near You",
  description:
    "Professional lawn mowing and yard maintenance with fast scheduling and upfront pricing.",
  telephone: "+18444663968",
  areaServed: {
    "@type": "Country",
    name: "United States"
  },
  priceRange: "$$",
  serviceType: [
    "Lawn Mowing",
    "Yard Maintenance",
    "Hedge Trimming",
    "Lawn Edging",
    "Weed Control",
    "Seasonal Cleanup"
  ]
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="min-h-screen bg-white pb-24 text-charcoal md:pb-0">
        <Header />
        <main>
          <Hero />
          <Services />
          <ArticleSection />
          <WhyChooseUs />
        </main>
        <Footer />
      </div>

      <MobileCallButton />
    </>
  );
}
