// Contact form options, shared by the form (client) and the API route (server).
// Values are stable identifiers; labels are what visitors and the inbox see.

export const serviceOptions = [
  { value: "website-design", label: "Website Design" },
  { value: "custom-development", label: "Custom Development" },
  { value: "website-redesign", label: "Website Redesign" },
  { value: "hosting-support", label: "Hosting & Support" },
  { value: "other", label: "Something else" },
];

// Aligned with the public ranges (D-1), plus "not sure".
export const budgetOptions = [
  { value: "500-750", label: "$500–$750" },
  { value: "750-1500", label: "$750–$1,500" },
  { value: "1500-2500", label: "$1,500–$2,500" },
  { value: "2500-plus", label: "$2,500 or more" },
  { value: "unsure", label: "Not sure yet. Let’s talk it through" },
];

export const formSources = ["homepage", "contact-page"];

export const labelFor = (options, value) =>
  options.find((option) => option.value === value)?.label;
