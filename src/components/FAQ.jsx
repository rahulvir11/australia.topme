// components/FAQ.jsx
export default function FAQ() {
  const faqs = [
    { q: "How do you generate solar leads in South Australia?", a: "We use local SEO targeting Adelaide, Mount Gambier, Whyalla, and regional SA, plus conversion‑optimised landing pages to capture high‑intent solar and battery customers." },
    { q: "Do you work with battery storage companies in Adelaide?", a: "Absolutely. We generate qualified battery leads for installers and suppliers across Adelaide and South Australia, focusing on premium customers." },
    { q: "How long does SEO take to generate solar leads in SA?", a: "Most clients see a steady increase in leads within 3–6 months. Local campaigns in Adelaide often produce calls within 4–8 weeks." },
    { q: "Do you guarantee a number of solar leads?", a: "While we cannot guarantee exact numbers, our data‑driven approach consistently increases lead volume by 200‑300% for SA solar businesses." },
    { q: "What does a lead generation campaign cost in South Australia?", a: "Monthly retainers start at $990 AUD for local SEO + lead tracking. Custom Enterprise Lead Generation packages available." },
    { q: "Can you help with Google Ads for solar in SA?", a: "Yes, we manage high‑converting Google Ads campaigns that complement organic SEO efforts." },
  ];

  return (
    <div className="my-8 bg-black/40 backdrop-blur-md rounded-3xl p-5 mx-2">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-center bg-gradient-to-r from-white via-yellow-400 to-emerald-400 bg-clip-text text-transparent mb-4">
        Frequently Asked Questions
      </h2>
      <div className="space-y-3 mt-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-[rgba(8,22,14,0.6)] rounded-xl p-4 border-l-4 border-l-emerald-400 transition-all hover:border-l-yellow-400">
            <strong className="text-yellow-400 block mb-1">{faq.q}</strong>
            <span className="text-sm text-[#d0e0d4] leading-relaxed">{faq.a}</span>
          </div>
        ))}
      </div>
    </div>
  );
}