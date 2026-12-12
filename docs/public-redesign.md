# Public website review

The opening pairs the existing sculpture with a compact introduction and two destinations. Candidates can go straight to a job description. Hiring partners can send a brief or ask for their own terms. The eight existing organisation marks describe past work.

## Maintaining jobs

Edit the catalogue in lib/jobs.ts. Keep the slug stable so a shared URL continues to work. Add a new record for each distinct job description. Use the exact city separator “ · ” for multi-city listings. Include only candidate-facing facts and omit private screening instructions. Check pay, schedule and eligibility with the employer.

- Six evergreen guides describe common roles, practice methods and interview prompts. They do not advertise vacancies. Guide enquiries ask about openings.
- Add only employer-approved postings to the public catalogue. Set published to true for public listings. The field selector switches to locations when city-specific listings exist.
- For a confirmed vacancy set openThrough to the last application date in YYYY-MM-DD format. It closes at the end of that day in India. Set closed to true for an early closure. Closed links still resolve with applications disabled.
- Rebuild after editing the catalogue. Check the job URL, search filters, mobile view and WhatsApp draft. Saved slugs live in the visitor’s browser.

## Design references

[Apple Jobs](https://jobs.apple.com/en-in/search?page=1) and [Apple search guidance](https://developer.apple.com/design/human-interface-guidelines/searching) informed the visible search and location controls. [W3C search results](https://www.w3.org/WAI/WCAG21/working-examples/aria-role-status-searchresults/) informed the count announcement. Following [Google guidance on expired jobs](https://developers.google.com/search/blog/2018/04/we-updated-our-job-posting-guidelines), unconfirmed roles have no JobPosting markup. The sitemap includes evergreen guides and approved open vacancies.
