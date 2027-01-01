import { CodeAlertAnswer } from "@/components/deals/CodeAlertAnswer";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata({ title: "Your code alert", description: "Confirm or stop a SaaSFolio code alert.", path: "/code-alert", noIndex: true }), referrer: "no-referrer" as const };

export default async function CodeAlertPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id, token, action } = await searchParams;
  const one = (value?: string | string[]) => typeof value === "string" ? value : "";
  return <div className="market-page"><div className="market-shell mx-auto max-w-xl space-y-5 pb-24 pt-36">
    <CodeAlertAnswer id={one(id)} token={one(token)} action={one(action) === "stop" ? "stop" : "confirm"} />
  </div></div>;
}
