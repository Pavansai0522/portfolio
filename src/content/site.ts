/**
 * Personal details and every external profile live here.
 * A social link with an empty `url` is hidden everywhere on the site.
 */
export const site = {
  name: "Pavansai Dasari",
  shortName: "Pavansai",
  role: "Software engineer",
  /**
   * The one-line target role. The hero, page titles, Open Graph image and
   * contact section all use it, so change it here to retarget the whole site.
   */
  headline: "Software engineer, AI and data",
  /** Shown in the contact section. */
  openTo: "Open to conversations about software engineering roles in AI and data.",
  currentRole: "Data engineer at Ericsson",
  location: "Virginia, USA",
  email: "pavansai.d3@gmail.com",
  /** Put the PDF at public/resume.pdf. Résumé links appear only once the file exists. */
  resume: "/resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pavansai.dev",
  /** This site's public source code. Linked from the footer and the "This site" skill notes. */
  source: "https://github.com/Pavansai0522/portfolio",
  description:
    "Pavansai Dasari is a software engineer for AI and data with six years of full-stack experience: AI agent pipelines, data pipelines and web platforms, plus photographs of the places in between.",
  yearsExperience: 6,
};

export type SocialId = "github" | "linkedin" | "youtube" | "facebook" | "pexels" | "instagram";

export type Social = { id: SocialId; label: string; url: string; handle?: string };

export const socials: Social[] = [
  { id: "github", label: "GitHub", url: "https://github.com/Pavansai0522", handle: "Pavansai0522" },
  // Empty entries stay hidden.
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/pavansai-dasari", handle: "pavansai-dasari" },
  { id: "youtube", label: "YouTube", url: "https://www.youtube.com/@PavanSai-lookatmyeyez", handle: "@PavanSai-lookatmyeyez" },
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=61597180011777" },
  { id: "pexels", label: "Pexels", url: "https://www.pexels.com/@pavan0307/", handle: "@pavan0307" },
  { id: "instagram", label: "Instagram", url: "" },
];

export const activeSocials = () => socials.filter((s) => s.url.trim().length > 0);
export const social = (id: SocialId) => activeSocials().find((s) => s.id === id);
