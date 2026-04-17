// components/CountryButtons.jsx
"use client";

export default function CountryButtons() {
  const countries = [
    // { name: "India", flag: "🇮🇳", code: "in" ,link:null},
    { name: "Adelaide", flag: "🇦🇺", code: "Adelaide", link:null },
    { name: "Mount Gambier", flag: "🇺🇸", code: "MountGambier", link:null },
    { name: "Whyalla", flag: "🇷🇺", code: "Whyalla", link:null },
    { name: "Port Augusta", flag: "🇮🇳", code: "PortAugusta", link:null },
  ];

  const handleCountryClick = (country) => {
    // Future: Implement country-specific routing or modal
    console.log(`Selected country: ${country}`);
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {countries.map((country) => {

        return country.link ? (
          <a
            key={country.code}
            href={country.link}
            className="country-btn"
          >
            {country.name}
          </a>
        ) : (
          <button
            key={country.code}
            onClick={() => handleCountryClick(country.name)}
            className="country-btn"
          >
          <i className="fas fa-flag" />
          {country.name}
        </button>)
      })}
    </div>
  );
}