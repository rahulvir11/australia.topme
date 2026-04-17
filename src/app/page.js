import LandingPageContent from "@/components/LandingPageContent";

export const metadata = {
  metadataBase: new URL("https://australia.topme.in"),
  title: "Solar Lead Generation Company in South Australia | TOPME Solar SA",
  description: "TOPME Solar SA generates high‑quality solar & battery leads in South Australia. SEO, websites & lead gen for solar installers across Adelaide, Mount Gambier, Whyalla & SA.",
  canonical: "https://australia.topme.in/",
  openGraph: {
    title: "Solar Lead Generation Company in South Australia | TOPME Solar SA",
    description: "TOPME Solar SA generates high‑quality solar & battery leads in South Australia. SEO, websites & lead gen for solar installers across Adelaide, Mount Gambier, Whyalla & SA.",
    url: "https://australia.topme.in/",
    image: "/topme_logo.png",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solar Lead Generation Company in South Australia | TOPME Solar SA",
    description: "TOPME Solar SA generates high‑quality solar & battery leads in South Australia. SEO, websites & lead gen for solar installers across Adelaide, Mount Gambier, Whyalla & SA.",
    image: "/topme_logo.png",
  },
};

export default function Home() {
  return (
    <div className="relative min-h-screen bg-radial-glow">
      <LandingPageContent />
    </div>
  );
}
