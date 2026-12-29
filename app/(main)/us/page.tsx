import { UsOverview, usMetadata } from "./_components";

export const metadata = usMetadata(
  "/us",
  "US IT Staffing & B2B Marketing Services",
  "FyerX helps US technology companies add dedicated India-based IT talent and launch B2B demand generation pilots."
);

export default function Page() {
  return <UsOverview />;
}
