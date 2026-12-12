// Review-only data is excluded from production routes until approved.
export type Job = {
  slug: string;
  company: string;
  title: string;
  city: string;
  experience: string;
  fresh?: boolean;
  schedule: string;
  pay?: string;
  summary: string;
  work: string[];
  requirements: string[];
  published?: boolean;
  openThrough?: string;
  closed?: boolean;
};
// Only add employer-approved public content to this repository.
const catalogue: Job[] = [];
const examples: Job[] = [
  {
    slug: "example-sales",
    title: "Business Development Associate",
    company: "Software · Example",
    city: "Gurugram",
    experience: "0–2 years",
    fresh: true,
    schedule: "Weekdays · Office",
    summary:
      "Help small businesses decide whether a software subscription is right for their team.",
    work: [
      "Call business owners who requested a trial and learn how they currently handle orders.",
      "Demonstrate the features that solve their problem and agree on a next step.",
      "Keep customer notes up to date and hand new accounts to the onboarding team.",
    ],
    requirements: [
      "Comfort leading a phone conversation and explaining pricing.",
      "Basic spreadsheet skills. Training is provided on the sales tools.",
    ],
  },
  {
    slug: "example-support",
    title: "Customer Support Specialist",
    company: "Retail · Example",
    city: "Bengaluru",
    experience: "1+ year",
    schedule: "Full-time · Rotating shifts",
    summary: "Resolve delivery and returns questions for online shoppers.",
    work: [
      "Trace delayed parcels with delivery partners and keep customers updated.",
      "Review refund requests against the returns policy.",
      "Report recurring issues to the warehouse team.",
    ],
    requirements: [
      "A year of customer service experience.",
      "Clear writing and experience with a ticketing system.",
    ],
  },
  {
    slug: "example-admissions",
    title: "Admissions Counsellor",
    company: "Education · Example",
    city: "Pune",
    experience: "Freshers welcome",
    fresh: true,
    schedule: "Tuesday to Saturday · Office",
    summary: "Guide applicants from their first course enquiry to enrolment.",
    work: [
      "Discuss study goals and compare courses with applicants.",
      "Explain fees and deadlines to families.",
      "Review applications for missing documents before submission.",
    ],
    requirements: [
      "Ability to explain courses to students and families.",
      "Attention to detail when reviewing records.",
    ],
  },
  {
    slug: "example-account",
    title: "Account Manager",
    company: "Software · Example",
    city: "Gurugram",
    experience: "2+ years",
    schedule: "Weekdays · Hybrid",
    summary: "Help existing customers get more from their subscription.",
    work: [
      "Review usage with team leads and plan training sessions.",
      "Coordinate technical support and follow up on unresolved issues.",
      "Prepare renewal proposals and discuss them with customers.",
    ],
    requirements: [
      "Two years managing business accounts.",
      "Experience presenting usage data to clients.",
    ],
  },
  {
    slug: "example-coordinator",
    title: "Operations Coordinator",
    company: "Logistics · Example",
    city: "Chennai",
    experience: "Freshers welcome",
    fresh: true,
    schedule: "Full-time · Office",
    summary: "Coordinate the daily movement of parcels between two local hubs.",
    work: [
      "Prepare dispatch lists and verify pickup times.",
      "Investigate missing scans and record handovers.",
      "Share a daily summary with the shift lead.",
    ],
    requirements: [
      "Confidence using spreadsheets and checking counts.",
      "Ability to coordinate with several teams by phone.",
    ],
  },
];
const review =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NODE_ENV === "development" ||
  (process.env.LOCAL_JD_REVIEW === "1" && !process.env.VERCEL);
const approved = catalogue.filter((j) => j.published);
export const jobs = review && !approved.length ? examples : approved;
export function status(job: Job) {
  if (!job.published) return "Example role";
  if (job.closed) return "Closed";
  if (!job.openThrough) return "Check availability";
  return Date.parse(job.openThrough + "T23:59:59+05:30") >= Date.now()
    ? "Open"
    : "Closed";
}
export function enquiry(job: Job) {
  return (
    "https://wa.me/917042873035?text=" +
    encodeURIComponent(
      "Hi Verveschool, " +
        (status(job) === "Open"
          ? "I’d like to apply for "
          : "is this role currently open? ") +
        job.title +
        " at " +
        job.company +
        " (" +
        job.city +
        ").\n\nName:\nCity:\nExperience:",
    )
  );
}
