import { hiringStages } from "@/lib/hiring";
export function HiringProcess() {
  return (
    <ol className="editorial-steps">
      {hiringStages.map((stage, index) => (
        <li key={stage.title}>
          <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <h3>{stage.title}</h3>
          <p>{stage.description}</p>
        </li>
      ))}
    </ol>
  );
}
