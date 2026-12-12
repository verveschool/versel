import { hiringPartners } from "@/lib/hiring";

const names = [
  "Project Studio",
  "Scaler",
  "YesMadam",
  "University Living",
  "Akrys AI",
  "Ikigai School of AI",
  "Meritshot",
  "Cerebrate Solutions",
];

export function PartnerLogos() {
  return (
    <ul className="partner-logos" aria-label="Selected organisations we’ve worked with">
      {names.map((name) => {
        const partner = hiringPartners.find((item) => item.name === name);
        return (
          <li key={name}>
            {partner ? (
              <img src={partner.src} alt={name} width={140} height={36} loading="lazy" />
            ) : (
              <span>{name}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
