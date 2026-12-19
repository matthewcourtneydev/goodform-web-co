// Contact form options, shared by the form (client) and the API route (server).
// Values are stable identifiers; labels are what visitors and the inbox see.

export const serviceOptions = [
  { value: "website-design", label: "Website Design" },
  { value: "custom-development", label: "Custom Development" },
  { value: "website-redesign", label: "Website Redesign" },
  { value: "hosting-support", label: "Hosting & Support" },
  { value: "other", label: "Something else" },
];

// Current website starting prices, plus "not sure".
export const budgetOptions = [
  { value: "100-249", label: "$100–$249" },
  { value: "250-499", label: "$250–$499" },
  { value: "500-plus", label: "$500 or more" },
  { value: "unsure", label: "Not sure yet. Let’s talk it through" },
];

// Accept older forms still open in a visitor’s browser after deployment.
// These are not displayed in the current form.
export const acceptedBudgetOptions = [
  ...budgetOptions,
  { value: "500-750", label: "$500–$750" },
  { value: "750-1500", label: "$750–$1,500" },
  { value: "1500-2500", label: "$1,500–$2,500" },
  { value: "2500-plus", label: "$2,500 or more" },
];

export const formSources = ["homepage", "contact-page"];

export const labelFor = (options, value) =>
  options.find((option) => option.value === value)?.label;
