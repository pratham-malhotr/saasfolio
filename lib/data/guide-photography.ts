import type { PhotoCredit } from "@/lib/data/research-photography";

export type GuideCover = { src: string; photo: string; alt: string; credit: PhotoCredit };

// Photographs from picjumbo (free for commercial use). The product tags are added
// by scripts/generate-guide-covers.mjs; `photo` is the same picture without them.
function cover(file: string, alt: string, page: string): GuideCover {
  return {
    src: `/images/guides/${file}.webp`, photo: `/images/guides/${file}-photo.webp`, alt,
    credit: { author: "picjumbo", sourceUrl: `https://picjumbo.com/${page}/`, licenseUrl: "https://picjumbo.com/faq-and-terms/" },
  };
}

export const guideCovers = {
  "beehiiv-vs-kit-vs-substack": cover("beehiiv-vs-kit-vs-substack", "Hands writing in a spiral notebook, with beehiiv, Kit and Substack logos", "man-writing-notes-and-thoughts-in-a-notebook"),
  "zapier-vs-make-vs-n8n": cover("zapier-vs-make-vs-n8n", "A laptop on a black leather desk mat, with Zapier, Make and n8n logos", "modern-laptop-and-smartphone-on-a-leather-mat"),
  "asana-vs-monday-vs-clickup": cover("asana-vs-monday-vs-clickup", "Wireframe sketches on paper notes, with Asana, monday.com and ClickUp logos", "webdesigners-sticky-notes-with-website-wireframe-layouts"),
  "intercom-vs-zendesk-startups": cover("intercom-vs-zendesk-startups", "A desk with a monitor and white headphones, with Intercom, Zendesk and Help Scout logos", "modern-desktop-setup-and-white-headphones"),
  "smartlead-vs-snov-io": cover("smartlead-vs-snov-io", "Hands typing on a laptop in a bright office, with Smartlead and Snov.io logos", "woman-writing-on-her-laptop-in-a-bright-white-office"),
  "cal-com-vs-calendly": cover("cal-com-vs-calendly", "A calendar open on a phone and a laptop, with Cal.com and Calendly logos", "using-calendar-on-iphone-xs-and-macbook-pro"),
  "beehiiv-vs-kit": cover("beehiiv-vs-kit", "A phone on a notebook beside a laptop, with beehiiv and Kit logos", "creativity-iphone-notebook-laptop-pen-glasses"),
  "streamyard-vs-riverside": cover("streamyard-vs-riverside", "A studio condenser microphone in a shock mount, with StreamYard and Riverside logos", "studio-microphone"),
  "systeme-io-free-plan-limits": cover("systeme-io-free-plan-limits", "A notebook, pen and phone beside a laptop, with the systeme.io logo", "laptop-notebook-and-smartphone-with-space-for-text"),
  "taplio-pricing": cover("taplio-pricing", "A person working with a laptop and calculator, with the Taplio logo", "woman-working-with-laptop-and-calculator"),
  "taplio-vs-authoredup": cover("taplio-vs-authoredup", "A laptop and phone on a table at home, with Taplio and AuthoredUp logos", "modern-laptop-and-smartphone-on-a-table-at-home"),
} satisfies Record<string, GuideCover>;
