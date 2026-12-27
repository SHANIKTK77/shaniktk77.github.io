// The page's sections, in order. Drives the header nav, the mobile menu and the
// active-section marker, and each section component uses its id and index.
export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "more-apps", label: "More apps" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
].map((s, i) => ({ ...s, index: String(i + 1).padStart(2, "0") }));

export const section = (id) => SECTIONS.find((s) => s.id === id);
