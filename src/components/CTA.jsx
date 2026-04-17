// components/CTA.jsx
export default function CTA({ onConnectClick }) {
  return (
    <div className="my-8 bg-gradient-to-r from-[#0e1f17] via-[#1b2c1a] to-[#2a0e0c] rounded-3xl py-8 px-5 text-center mx-2">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Ready to Dominate the South Australian Solar Market?</h2>
      <p className="text-[#d0e0d4] max-w-lg mx-auto mb-4">
        <strong>We don't just build websites — we generate high‑quality solar & battery leads.</strong>
      </p>
      <button 
        onClick={onConnectClick} 
        className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-extrabold py-3 px-6 rounded-full text-base inline-flex items-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/40 cursor-pointer"
      >
        <i className="fas fa-sun" />
        Get More Solar Leads in South Australia Today
      </button>
      <p className="mt-4 text-xs text-[#bfd9cc]">
        📞 08 1234 5678 | ✉️ sa@topmesolar.com.au | 456 King William St, Adelaide SA 5000 | Limited onboarding slots
      </p>
    </div>
  );
}