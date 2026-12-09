import { hiringStages } from "@/lib/hiring";

// The home page groups the approved sourcing and assessment stages into one step.
type Stage = { title: string; description: string; activities?: string[] };
const journeySteps: Stage[] = [
  { title: "Understand the requirement", description: "Clarify the work, responsibilities and capabilities with the hiring team." },
  { title: "Find and assess talent", description: "Identify relevant candidates, then screen and assess their alignment with the role." },
  { title: "Introduce and coordinate", description: "Share the shortlist, coordinate interviews and feedback. The employer makes the final decision." },
  { title: "Follow through", description: "Stay in touch after the hiring decision and support the transition when someone joins." },
];

export function HiringProcess({ compact = false }: { compact?: boolean }) {
  const stages: Stage[] = compact ? journeySteps : hiringStages;
  return (
    <ol className={`hiring-process ${compact ? "hiring-process-compact" : ""}`}>
      {stages.map((stage, index) => (
        <li key={stage.title} className="hiring-stage">
          <span className="stage-number" aria-label={`Stage ${index + 1}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3>{stage.title}</h3>
          <p>{stage.description}</p>
          {stage.activities && (
              <ul className="stage-activities">
                {stage.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
