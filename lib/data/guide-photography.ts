import type { PhotoCredit } from "@/lib/data/research-photography";

/** A product shown on a cover: its icon file (null when we have none) and its name ("" when the icon is the name). */
export type CoverTag = [icon: string | null, label: string];
export type GuideCover = { src: string; photo: string; alt: string; credit: PhotoCredit; tags: CoverTag[] };

// Free for commercial use. Some picjumbo pictures are AI-made, so captions say "Image by".
const picjumbo = { author: "picjumbo", pages: "https://picjumbo.com", licenseUrl: "https://picjumbo.com/faq-and-terms/" };
const picography = { author: "Picography", pages: "https://picography.co", licenseUrl: "https://picography.co/terms/" };

const names: Record<string, string> = { kit: "Kit" };
/** `photo` is the picture without product tags, for sharing cards. */
function cover(slug: string, scene: string, site: typeof picjumbo, page: string, tags: CoverTag[] = []): GuideCover {
  const products = tags.map(([icon, label]) => label || names[icon!]);
  return {
    src: `/images/covers/${slug}.webp`, photo: `/images/covers/${slug}${tags.length ? "-photo" : ""}.webp`,
    alt: products.length ? `${scene}, with ${products.length > 1 ? `${products.slice(0, -1).join(", ")} and ${products.at(-1)}` : products[0]} shown` : scene,
    credit: { author: site.author, sourceUrl: `${site.pages}/${page}/`, licenseUrl: site.licenseUrl }, tags,
  };
}

// One picture per guide, keyed by article slug. scripts/generate-guide-covers.mjs builds the files.
export const GUIDE_COVERS: Record<string, GuideCover> = {
  "evaluate-ai-software-free-trials": cover("evaluate-ai-software-free-trials", "A white humanoid robot in profile against a pink background", picjumbo, "mellow-portrait-of-a-robotic-woman"),
  "digitalocean-app-platform-review": cover("digitalocean-app-platform-review", "Aerial view of turquoise waves washing onto a sandy beach", picjumbo, "aerial-view-of-turquoise-ocean-waves-and-sandy-beach", [["digitalocean", "DigitalOcean"]]),
  "flyio-vs-render-stateful-docker-app": cover("flyio-vs-render-stateful-docker-app", "Hot air balloons over a red canyon at sunrise", picjumbo, "hot-air-balloons-flying-over-canyon-during-the-golden-hour", [["fly-io", "Fly.io"], ["render", "Render"]]),
  "railway-vs-digitalocean-app-platform-storage": cover("railway-vs-digitalocean-app-platform-storage", "Railway tracks crossing between orange autumn trees", picjumbo, "railway-line", [["railway", "Railway"], ["digitalocean", "DigitalOcean"]]),
  "render-vs-railway-nodejs-side-project": cover("render-vs-railway-nodejs-side-project", "A high-speed train racing past city lights at night", picjumbo, "railway-train-big-city-transportation", [["render", "Render"], ["railway", "Railway"]]),
  "vercel-vs-vps-nextjs-saas": cover("vercel-vs-vps-nextjs-saas", "A triangular stone tower beside a curved glass building", picography, "architecture-abstract-structure", [["vercel", "Vercel"]]),
  "hetzner-arm-vs-x86-docker-vps": cover("hetzner-arm-vs-x86-docker-vps", "Close-up of a green circuit board with silver solder points", picjumbo, "printed-circuit-board-close-up", [["hetzner", "Hetzner"]]),
  "shared-vcpu-vs-dedicated-vcpu-wordpress": cover("shared-vcpu-vs-dedicated-vcpu-wordpress", "A circuit board that looks like a city glowing gold at night", picjumbo, "computer-chip-looking-like-a-city"),
  "coderabbit-review-github-pull-requests": cover("coderabbit-review-github-pull-requests", "A rabbit lit in pink and blue against a pink background", picjumbo, "easter-bunny-in-photo-studio", [["coderabbit", "CodeRabbit"]]),
  "baserow-review-postgresql-operations": cover("baserow-review-postgresql-operations", "An open drawer with neatly sorted markers and stationery", picjumbo, "drawer-with-highlighting-pens", [["baserow", "Baserow"]]),
  "build-a-saas-budget-before-buying": cover("build-a-saas-budget-before-buying", "A golden piggy bank between stacks of gold coins", picjumbo, "golden-piggy-bank-money-budgeting"),
  "saas-coupon-renewal-price-checklist": cover("saas-coupon-renewal-price-checklist", "A pink alarm clock on a pale background", picjumbo, "pink-vintage-alarm-clock-retro"),
  "annual-vps-vs-hourly-cloud-staging": cover("annual-vps-vs-hourly-cloud-staging", "Three vintage alarm clocks on a desk in warm light", picjumbo, "old-alarm-clocks-analog-time-retro"),
  "compare-saas-team-seat-costs": cover("compare-saas-team-seat-costs", "Rows of red seats in an empty cinema", picjumbo, "home-theatre-red-seats-small-cinema"),
  "compare-saas-deal-membership-fees": cover("compare-saas-deal-membership-fees", "A glass jar filled with coins in front of warm lights", picjumbo, "christmas-budget-money-expenses-shopping"),
  "find-and-use-saas-coupon-codes": cover("find-and-use-saas-coupon-codes", "A sale sign on a bright red wall", picjumbo, "sale-sign-red-and-gold"),
  "startup-software-credits-and-renewal-costs": cover("startup-software-credits-and-renewal-costs", "Bright orange flames beneath a rocket at launch", picography, "rocket-launch"),
  "hosting-introductory-discount-vs-renewal-cost": cover("hosting-introductory-discount-vs-renewal-cost", "Stone steps climbing a hillside above the sea", picjumbo, "brick-staircase-in-monaco"),
  "lifetime-software-deal-checklist": cover("lifetime-software-deal-checklist", "A path through an ancient mossy forest", picjumbo, "mysterious-forest-with-old-wrinkled-trees"),
  "verify-software-privacy-claims": cover("verify-software-privacy-claims", "Padlocks on the doors of blue shipping containers", picjumbo, "blue-shipping-container-doors-close-up"),
  "hostinger-hosting-review": cover("hostinger-hosting-review", "A white tower with curved balconies against a blue sky", picjumbo, "modern-minimalist-apartment-building", [["hostinger", "Hostinger"]]),
  "hosting-sla-vs-application-uptime-recovery": cover("hosting-sla-vs-application-uptime-recovery", "A lighthouse on a headland at sunset", picography, "lighthouse-sunset-landscape"),
  "hetzner-vs-digitalocean-small-business-vps": cover("hetzner-vs-digitalocean-small-business-vps", "A French bulldog in sunglasses beside a coffee cup at a cafe", picjumbo, "french-bulldog-with-sunglasses-sitting-in-city-street-cafe", [["hetzner", "Hetzner"], ["digitalocean", "DigitalOcean"]]),
  "vultr-vs-linode-small-application": cover("vultr-vs-linode-small-application", "Sunrise over green rice terraces and palm trees", picjumbo, "breathtaking-bali-nature", [["vultr", "Vultr"], [null, "Linode"]]),
  "cloudways-vs-digitalocean-wordpress-management": cover("cloudways-vs-digitalocean-wordpress-management", "A sea of soft pink clouds seen from above", picjumbo, "above-pink-clouds", [[null, "Cloudways"], ["digitalocean", "DigitalOcean"]]),
  "cloudflare-pages-review": cover("cloudflare-pages-review", "A vivid orange sunset over calm water", picjumbo, "sunset-and-golden-clouds-above-the-sea", [["cloudflare", "Cloudflare"]]),
  "cloudflare-workers-vs-vps-upload-api": cover("cloudflare-workers-vs-vps-upload-api", "Red and blue streaks of light bursting outward", picjumbo, "colorful-cosmic-burst-abstract-background-with-light-trails", [["cloudflare", "Cloudflare"]]),
  "n8n-vps-sizing-concurrency-backups": cover("n8n-vps-sizing-concurrency-backups", "Interlocking metal gears in a machine", picography, "industrial-machine-gears", [["n8n", "n8n"]]),
  "wordpress-hosting-email-vs-transactional-email": cover("wordpress-hosting-email-vs-transactional-email", "A turquoise envelope on a coral background", picjumbo, "blue-envelope-love-letter", [["wordpress", "WordPress"]]),
  "hosting-bandwidth-overage-cost-guide": cover("hosting-bandwidth-overage-cost-guide", "Long trails of car lights on a highway at night", picjumbo, "highway-at-night"),
  "staging-noindex-production-launch-checklist": cover("staging-noindex-production-launch-checklist", "A microphone and drum kit on a stage in blue light", picography, "microphone-drums-stage"),
  "change-web-host-without-domain-transfer": cover("change-web-host-without-domain-transfer", "Two smiling people holding the key to a new home", picjumbo, "happy-couple-moving-in-and-holding-key-of-their-new-home"),
  "coolify-vs-managed-hosting-solo-developer": cover("coolify-vs-managed-hosting-solo-developer", "A blue iceberg floating in calm water", picjumbo, "large-piece-of-glacier-in-water", [["coolify", "Coolify"]]),
  "vps-hosting-india-region-latency": cover("vps-hosting-india-region-latency", "Aerial view of traffic on a wide city road at night", picjumbo, "night-traffic-on-dubai-roads"),
  "website-migration-seo-checklist": cover("website-migration-seo-checklist", "The Golden Gate Bridge disappearing into fog", picjumbo, "the-golden-gate-bridge-partly-covered-in-fog"),
  "student-software-discounts-after-graduation": cover("student-software-discounts-after-graduation", "A stack of purple and pink notebooks on a desk", picography, "stack-books-objects"),
  "hostinger-vs-siteground-wordpress-renewal": cover("hostinger-vs-siteground-wordpress-renewal", "A winding road through a tall redwood forest", picography, "empty-rural-road", [["hostinger", "Hostinger"], ["siteground", "SiteGround"]]),
  "ghost-self-hosted-vs-managed-publishing": cover("ghost-self-hosted-vs-managed-publishing", "Hands typing on a vintage black typewriter", picography, "desk-typewriter-hands", [["ghost", "Ghost"]]),
  "buttondown-review-paid-newsletter": cover("buttondown-review-paid-newsletter", "A person in a suit reading a business newspaper", picography, "man-reading-newspaper", [["buttondown", "Buttondown"]]),
  "object-storage-vs-vps-disk-uploads": cover("object-storage-vs-vps-disk-uploads", "A black shipping container in a dark studio", picjumbo, "black-shipping-container-dark-design-shipping-website-background"),
  "postgres-on-vps-vs-managed-database": cover("postgres-on-vps-vs-managed-database", "Two elephants walking side by side, in black and white", picography, "elephant-in-africa"),
  "vps-snapshots-vs-wordpress-backups": cover("vps-snapshots-vs-wordpress-backups", "A Polaroid instant camera in dark red light", picography, "polaroid-camera", [["wordpress", "WordPress"]]),
  "supabase-review-multi-tenant-saas": cover("supabase-review-multi-tenant-saas", "The corner of a brick apartment building with many windows", picography, "city-building-pattern", [["supabase", "Supabase"]]),
  "kinsta-vs-siteground-freelance-wordpress-clients": cover("kinsta-vs-siteground-freelance-wordpress-clients", "Pencils, a paper tube and a wooden figure on a dark blue desk", picography, "artist-background-pencils", [["kinsta", "Kinsta"], ["siteground", "SiteGround"]]),
  "woocommerce-hosting-php-workers-vs-ram": cover("woocommerce-hosting-php-workers-vs-ram", "A market stall full of fresh vegetables", picography, "vegetable-market", [["woocommerce", "WooCommerce"]]),
  "multiple-client-websites-one-vps-isolation": cover("multiple-client-websites-one-vps-isolation", "Hillside houses with lit windows at dusk", picography, "suburb-night-lights"),
  "fluent-forms-review-wordpress-leads": cover("fluent-forms-review-wordpress-leads", "A notepad, pencil and paper clips on a yellow background", picography, "notepad-desk-background", [["fluent-forms", "Fluent Forms"]]),
  "hetzner-vs-ovhcloud-european-vps": cover("hetzner-vs-ovhcloud-european-vps", "Paris and the Eiffel Tower at sunset, seen from above", picography, "aerial-cityscape-sunset", [["hetzner", "Hetzner"], ["ovhcloud", "OVHcloud"]]),
  "scaleway-vs-hetzner-european-saas": cover("scaleway-vs-hetzner-european-saas", "Colorful historic houses around a European town square", picjumbo, "square-with-a-fountain-in-telc-czech-republic", [["scaleway", "Scaleway"], ["hetzner", "Hetzner"]]),
  "upcloud-vs-digitalocean-vps-application": cover("upcloud-vs-digitalocean-vps-application", "A narrow path along a mountain ridge above the clouds", picjumbo, "path-on-the-mountain-ridge-at-sunset", [[null, "UpCloud"], ["digitalocean", "DigitalOcean"]]),
  "cloudflare-pages-vs-netlify-affiliate-blog": cover("cloudflare-pages-vs-netlify-affiliate-blog", "A glowing red neon open sign", picjumbo, "open-neon-sign-in-old-interior", [["cloudflare", "Cloudflare"], ["netlify", "Netlify"]]),
  "hostinger-vps-vs-managed-wordpress-solo-blogger": cover("hostinger-vps-vs-managed-wordpress-solo-blogger", "An orange tent glowing on a mountain at sunset", picjumbo, "camping-on-a-mountain-peak", [["hostinger", "Hostinger"]]),
  "solo-publisher-wordpress-operating-plan": cover("solo-publisher-wordpress-operating-plan", "A hiker with open arms facing misty mountains", picjumbo, "man-conquered-a-high-mountain-motivation"),
  "compare-saas-pricing-limits": cover("compare-saas-pricing-limits", "A car rev counter with a bright red needle", picography, "speedometer-car-dashboard"),
  "fireflies-ai-review-client-meetings": cover("fireflies-ai-review-client-meetings", "A cup of coffee on a table during a meeting", picjumbo, "business-creative-meeting-in-cafe", [["fireflies-ai", "Fireflies.ai"]]),
  "wordpress-cache-vs-hosting-upgrade-ttfb": cover("wordpress-cache-vs-hosting-upgrade-ttfb", "A car speedometer lit up on a dark dashboard", picjumbo, "speedometer-in-a-car", [["wordpress", "WordPress"]]),
  "checkly-review-api-playwright-monitoring": cover("checkly-review-api-playwright-monitoring", "Coin-operated binoculars overlooking a harbor", picjumbo, "monaco-viewpoint-with-binoculars-telescope", [["checkly", "Checkly"]]),
  "gohighlevel-voice-ai-receptionist-test": cover("gohighlevel-voice-ai-receptionist-test", "A friendly white reception robot holding a tablet", picography, "white-robot", [[null, "HighLevel"]]),
  "taplio-pricing-starter-vs-growth-vs-pro": cover("taplio-pricing-starter-vs-growth-vs-pro", "Pastel pencils in a glass jar against a pink wall", picjumbo, "mixed-color-pencils-pastel-colors", [["taplio", "Taplio"]]),
  "taplio-vs-authoredup": cover("taplio-vs-authoredup", "A diagonal row of sharpened colored pencils", picography, "colored-pencil-background-art", [["taplio", "Taplio"], ["authoredup", "AuthoredUp"]]),
  "beehiiv-vs-kit-newsletter": cover("beehiiv-vs-kit-newsletter", "A bee feeding on a purple lavender flower", picjumbo, "carpenter-bee-on-lavender-flower", [["beehiiv", "beehiiv"], ["kit", ""]]),
  "systeme-io-free-plan-limits": cover("systeme-io-free-plan-limits", "A rainbow-striped notebook with a gold pen", picography, "paper-notebook-flat", [["systeme-io", "systeme.io"]]),
  "zapier-vs-make-vs-n8n-pricing": cover("zapier-vs-make-vs-n8n-pricing", "Streaks of light in a tunnel, seen at high speed", picjumbo, "fast-movement-photography-in-a-subway-tunnel", [["zapier", "Zapier"], ["make", "Make"], ["n8n", "n8n"]]),
  "intercom-early-stage-vs-zendesk-for-startups": cover("intercom-early-stage-vs-zendesk-for-startups", "Black wireless headphones on a white background", picography, "wireless-headphones-isolated", [["intercom", "Intercom"], ["zendesk", "Zendesk"], ["help-scout", "Help Scout"]]),
  "smartlead-vs-snov-io": cover("smartlead-vs-snov-io", "A snowy mountain peak glowing red at sunrise", picography, "snow-mountain-summit-sunlight", [["smartlead", "Smartlead"], ["snov-io", "Snov.io"]]),
  "cal-com-vs-calendly": cover("cal-com-vs-calendly", "A hand writing in a paper planner", picography, "writing-hand-note", [["cal-com", "Cal.com"], ["calendly", "Calendly"]]),
  "asana-vs-monday-vs-clickup-pricing": cover("asana-vs-monday-vs-clickup-pricing", "Wireframe sketches on paper notes", picjumbo, "webdesigners-sticky-notes-with-website-wireframe-layouts", [["asana", "Asana"], ["monday", "monday.com"], ["clickup", "ClickUp"]]),
  "streamyard-vs-riverside-video-podcast": cover("streamyard-vs-riverside-video-podcast", "A studio condenser microphone in a shock mount", picjumbo, "studio-microphone", [["streamyard", "StreamYard"], ["riverside-fm", "Riverside"]]),
  "beehiiv-vs-kit-vs-substack": cover("beehiiv-vs-kit-vs-substack", "Hands writing in a spiral notebook", picjumbo, "man-writing-notes-and-thoughts-in-a-notebook", [["beehiiv", "beehiiv"], ["kit", ""], ["substack", "Substack"]]),
};

export function guideCover(slug: string): GuideCover {
  const found = GUIDE_COVERS[slug];
  if (!found) throw new Error(`Add a cover for the guide "${slug}" to lib/data/guide-photography.ts`);
  return found;
}
