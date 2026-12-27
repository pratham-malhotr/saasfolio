export type ChatCode = { code: string; saving: string; tested?: string };
/** Everything here comes from the catalog, never from the language model. */
export type ChatBrand = {
  slug: string; name: string; category: string; href: string;
  headline?: string; codes: ChatCode[]; moreCodes: number; savings: string[]; checked?: string;
};
export type ChatLink = { label: string; href: string };
export type ChatAnswer = { reply: string; brands: ChatBrand[]; links: ChatLink[]; suggestions: string[] };
export type ChatTurn = { role: "user" | "assistant"; content: string };
export const MAX_MESSAGE = 400;
