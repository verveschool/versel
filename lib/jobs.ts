export type Job = {
  guide?: boolean;
  profile?: string;
  practice?: string;
  learning?: string[];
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

function guide(
  slug: string,
  company: string,
  title: string,
  fresh: boolean,
  summary: string,
  work: string[],
  learning: string[],
  practice: string,
): Job {
  return {
    slug,
    company,
    title,
    fresh,
    summary,
    work,
    learning,
    practice,
    guide: true,
    published: true,
    city: "",
    schedule: "",
    experience: fresh ? "Entry level" : "Prior experience helpful",
    requirements: [],
  };
}
const guides = [
  guide(
    "business-development-associate",
    "Sales",
    "Business Development Associate",
    true,
    "Your first job on a call is to find out why someone got in touch. Their answer tells you whether to offer a demo, agree on a later call or leave it there.",
    [
      "Speak to people who have shown interest. Ask what they use today and what they want to change.",
      "Show the part of the product that solves their problem. Explain the cost and answer questions.",
      "Record what you heard, the decision and the next step. Review which conversations turned into sales.",
    ],
    [
      "Practise discovery by asking one open question at a time. After each call, write the customer’s goal in a sentence using their words.",
      "Build judgement by comparing two calls with different outcomes. Look for the moment the buyer became interested or hesitant and try a different question next time.",
    ],
    "A prospect says “It’s too expensive.” What would you ask before talking about a discount?",
  ),
  guide(
    "admissions-counsellor",
    "Education",
    "Admissions Counsellor",
    true,
    "Help a student decide whether a course fits their goals, budget and available time. Sometimes the best advice is to wait.",
    [
      "Ask what the student hopes to do after the course and how much time they can commit each week.",
      "Compare the syllabus, prerequisites, costs and deadlines with the student and their family.",
      "Check application documents and explain what happens after submission.",
    ],
    [
      "Learn to read a syllabus from a student’s perspective. Take one module and explain the skill it teaches in plain language.",
      "Practise discussing trade-offs by comparing two courses for the same learner. Separate verified outcomes from possibilities.",
    ],
    "A working student has six hours a week. The course requires ten. How would you help them decide?",
  ),
  guide(
    "customer-support-specialist",
    "Support",
    "Customer Support Specialist",
    true,
    "When a customer reports a problem, you own the conversation until they know what happened and what comes next.",
    [
      "Read the conversation history before asking the customer to repeat anything.",
      "Reproduce the issue or trace the order. Solve what you can and pass the rest to the right team with evidence.",
      "Give the customer a time for the next update and check that the fix worked.",
    ],
    [
      "Develop troubleshooting skills by changing one thing at a time and recording the result.",
      "Build clarity by rewriting a technical explanation as three short steps. Try following them yourself before sending.",
    ],
    "A payment went through twice and the refund is pending. Write the first message you’d send.",
  ),
  guide(
    "customer-success-manager",
    "Customer success",
    "Customer Success Manager",
    false,
    "Help customers get the result they signed up for. The work begins after the sale and continues through renewal.",
    [
      "Agree on a first milestone with a new customer and show their team how to reach it.",
      "Spot drops in usage and ask what changed before proposing a solution.",
      "Review progress with the buyer and discuss what they need for the next term.",
    ],
    [
      "Learn to interpret usage data by pairing one metric with a customer conversation. Check whether the two tell the same story.",
      "Practise running a review by turning a month of activity into one result, one obstacle and a decision.",
    ],
    "Your biggest account has stopped using a key feature. Which two things would you check before calling?",
  ),
  guide(
    "inside-sales",
    "Sales",
    "Inside Sales Executive",
    false,
    "Take a buyer from a first serious conversation to a decision over phone, video and email.",
    [
      "Confirm the buyer’s priorities, budget and decision process.",
      "Run a demonstration around a real task and prepare a written proposal.",
      "Track outstanding questions, forecast deals and hand new customers over to the delivery team.",
    ],
    [
      "Develop negotiation skills by listing what each side values before discussing price. Test whether timing or scope matters more.",
      "Improve forecasts by comparing expected close dates with actual decisions. Identify the evidence that was missing.",
    ],
    "A buyer wants a lower price and a faster start. What can you offer without making a promise you can’t keep?",
  ),
  guide(
    "sales-development-representative",
    "Sales",
    "Sales Development Representative",
    true,
    "Find businesses with a problem your team can solve and start a conversation with the right person.",
    [
      "Research a small group of accounts and identify who owns the problem.",
      "Write a short introduction linked to something specific about each business.",
      "Check interest and timing, arrange a meeting and brief the person taking the next call.",
    ],
    [
      "Learn to research an account by turning a public announcement into a question about a business need.",
      "Practise writing by testing two opening lines and comparing the quality of replies. Keep a record of what prompted a conversation.",
    ],
    "A company has opened a second office. Write a two-line message asking how they plan to train the new team.",
  ),
];
export const jobs = [...catalogue.filter((j) => j.published), ...guides];
export function status(job: Job) {
  if (job.guide) return "Role guide";
  if (job.closed) return "Closed";
  if (!job.openThrough) return "Check availability";
  return Date.parse(job.openThrough + "T23:59:59+05:30") >= Date.now()
    ? "Open"
    : "Closed";
}
export function enquiry(job: Job) {
  if (job.guide)
    return (
      "https://wa.me/917042873035?text=" +
      encodeURIComponent(
        "Hi Verveschool, are there any openings for the role of " +
          job.title +
          "?\n\nCity:\nExperience:",
      )
    );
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

export const paths: Record<
  string,
  { next: string; related: string[]; tip: string }
> = {
  "business-development-associate": {
    next: "Once you can qualify an enquiry and handle objections, try owning the full sale as an inside sales executive. If you prefer finding new buyers, explore sales development.",
    related: ["inside-sales", "sales-development-representative"],
    tip: "Ask what the buyer is comparing the price with. A smaller budget and an unclear benefit call for different conversations.",
  },
  "admissions-counsellor": {
    next: "You could move into programme advising or lead a counselling team. Practise reviewing a colleague’s call for accuracy, especially around cost and outcomes.",
    related: ["customer-success-manager", "business-development-associate"],
    tip: "Start with the four-hour gap. Explore a lighter course or a later start and check the consequences of missing a class.",
  },
  "customer-support-specialist": {
    next: "Repeated issues are a route into quality assurance. Document one pattern and test a fix. For longer customer relationships, consider customer success.",
    related: ["customer-success-manager", "admissions-counsellor"],
    tip: "Acknowledge the second charge, explain what you can verify and give a time for the next update. Avoid promising a refund date you can’t confirm.",
  },
  "customer-success-manager": {
    next: "Managing larger accounts takes experience working with several decision makers. Practise writing a renewal plan that addresses each person’s priorities.",
    related: ["customer-support-specialist", "inside-sales"],
    tip: "Check whether the usage drop affects everyone and whether anything changed in the product. Bring a question to the call before offering a remedy.",
  },
  "inside-sales": {
    next: "To move into account management, stay involved through onboarding. Compare what the buyer expected with what they used in the first month.",
    related: ["business-development-associate", "customer-success-manager"],
    tip: "Ask which matters more, price or speed. Discuss a smaller first phase and confirm capacity before committing to a date.",
  },
  "sales-development-representative": {
    next: "To move into closing deals, ask to join the meetings you book. Track which introductions progress and practise leading the first part of a demo.",
    related: ["business-development-associate", "inside-sales"],
    tip: "Use the new office as a reason to write. Ask one specific question about onboarding and make it easy to answer.",
  },
};
