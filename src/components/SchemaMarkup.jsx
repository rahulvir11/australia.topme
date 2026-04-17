// components/SchemaMarkup.jsx
export default function SchemaMarkup() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "TOPME Solar SA",
    "url": "https://australia.topme.in/",
    "logo": "https://australia.topme.in/topme_logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+61-8-1234-5678",
      "contactType": "customer service",
      "areaServed": "AU-SA",
      "availableLanguage": ["English"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "456 King William Street",
      "addressLocality": "Adelaide",
      "addressRegion": "SA",
      "postalCode": "5000",
      "addressCountry": "AU"
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "TOPME Solar SA – Lead Generation for Solar & Battery",
    "image": "https://australia.topme.in/topme_logo.png",
    "telephone": "+61-8-1234-5678",
    "email": "hello@topmesolar.com.au",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "456 King William Street",
      "addressLocality": "Adelaide",
      "addressRegion": "SA",
      "postalCode": "5000",
      "addressCountry": "AU"
    },
    "priceRange": "$$",
    "openingHours": "Mo-Fr 09:00-18:00",
    "areaServed": "South Australia"
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Solar Lead Generation",
    "provider": {
      "@type": "Organization",
      "name": "TOPME Solar SA"
    },
    "areaServed": "South Australia",
    "description": "We generate high‑intent solar and battery leads for installers across Adelaide, Mount Gambier, Whyalla, Port Augusta and all SA."
  };


  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do you generate solar leads in South Australia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We use local SEO targeting Adelaide, Mount Gambier, Whyalla, and regional SA, plus conversion‑optimised landing pages to capture high‑intent solar and battery customers."
        }
      },
      {
        "@type": "Question",
        "name": "Do you work with battery storage companies in Adelaide?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We generate qualified battery leads for installers and suppliers across Adelaide and South Australia, focusing on premium customers."
        }
      },
      {
        "@type": "Question",
        "name": "How long does SEO take to generate solar leads in SA?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most clients see a steady increase in leads within 3–6 months. Local campaigns in Adelaide often produce calls within 4–8 weeks."
        }
      },
      {
        "@type": "Question",
        "name": "Do you guarantee a number of solar leads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "While we cannot guarantee exact numbers, our data‑driven approach consistently increases lead volume by 200‑300% for SA solar businesses."
        }
      },
      {
        "@type": "Question",
        "name": "What does a lead generation campaign cost in South Australia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Monthly retainers start at $990 AUD for local SEO + lead tracking. Custom Enterprise Lead Generation packages available."
        }
      }
    ]
  };

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "TOPME Solar SA Lead Generation Services",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.95",
      "reviewCount": "98"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Sarah Chen"
        },
        "reviewBody": "TOPME Solar SA transformed our lead flow. We're now the go‑to solar installer in Adelaide thanks to their SEO and website."
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />
    </>
  );
}
