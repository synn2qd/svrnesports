export const philosophy = {
  headline: "INDEPENDENT BY DESIGN.",
  body: "SOVEREIGN exists at the intersection of fashion, competition, creativity, and culture. Built independently with a relentless ambition to create something greater.",
};

export const values = [
  { name: "Independence", text: "We build on our own terms — our own organization, our own label, our own standards." },
  { name: "Discipline", text: "Quality is a habit. Every garment, every graphic and every match gets the same care." },
  { name: "Ambition", text: "We are starting at the beginning, and we intend to go all the way." },
  { name: "Creativity", text: "Competition, apparel and content all come from the same design-led mindset." },
  { name: "Competitive excellence", text: "When we compete, we prepare properly and hold ourselves to the highest standard." },
  { name: "Authenticity", text: "We only say what is true. No borrowed history, no inflated numbers." },
];

/** Leadership — fill in with real people once they agree to be listed. */
export const leadership: { name: string; role: string; photo?: string }[] = [];

export const partnerOpportunities = [
  { title: "Competitive esports", text: "Grow alongside our competitive division from its first season, starting with Fortnite in North America." },
  { title: "Apparel collaborations", text: "Co-designed capsules and limited releases built to the same standard as our own drops." },
  { title: "Content production", text: "Original series, creator campaigns and stream integrations produced through SOVEREIGN MEDIA." },
  { title: "Digital campaigns", text: "Social-first launch campaigns, from concept and art direction to delivery." },
  { title: "Brand integrations", text: "Thoughtful placement across our teams, drops and broadcasts — never bolted on." },
  { title: "Community activations", text: "Events, tournaments and experiences built around the people who support SOVEREIGN." },
];

export const inquiryTypes = [
  { value: "general", label: "General inquiry" },
  { value: "partnerships", label: "Business partnership" },
  { value: "apparel", label: "Apparel support" },
  { value: "competitive", label: "Competitive recruitment" },
  { value: "creator", label: "Content creator recruitment" },
  { value: "media", label: "Media inquiry" },
] as const;
