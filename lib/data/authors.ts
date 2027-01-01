// The named person responsible for SaaSFolio's guides (E-E-A-T: a real, verifiable
// editor instead of an anonymous label). Only add a profile here that is genuinely
// this person's; search engines and AI answer engines use `sameAs` to connect the
// byline to the same identity elsewhere.
/** The editor's own newsletter, published on beehiiv. */
export const OWNERS_BRIEF_URL = "https://theownersbrief.beehiiv.com/";

export const EDITOR = {
  slug: "pratham-malhotra",
  name: "Pratham Malhotra",
  role: "Founder and editor, SaaSFolio",
  avatarLetter: "P",
  bio: "Pratham Malhotra founded SaaSFolio and edits its discount guides, pricing comparisons and buying guides. Each guide is built from the provider's official plan and program pages and cites them; worked cost examples state their assumptions. They are not hands-on benchmarks, customer results or checkout tests.",
  github: "pratham-malhotr",
  // Add further profiles (e.g. LinkedIn, X) as full URLs once confirmed by the owner.
  sameAs: ["https://github.com/pratham-malhotr", "https://dev.to/prathammalhotra", OWNERS_BRIEF_URL],
} as const;

export const EDITOR_PATH = `/authors/${EDITOR.slug}`;

/** The article author shape used by DetailedArticle. */
export const EDITOR_ARTICLE_AUTHOR = {
  name: EDITOR.name,
  role: EDITOR.role,
  avatarLetter: EDITOR.avatarLetter,
  bio: EDITOR.bio,
  github: EDITOR.github,
};
