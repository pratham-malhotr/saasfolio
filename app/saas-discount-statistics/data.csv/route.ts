import { saasDiscountCsv } from "@/lib/saas-discount-stats";

// The dataset behind /saas-discount-statistics: one row per officially sourced saving.
export const revalidate = 3600;

export function GET() {
  return new Response(saasDiscountCsv(), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="saasfolio-saas-discounts.csv"',
      "X-Robots-Tag": "noindex",
    },
  });
}
