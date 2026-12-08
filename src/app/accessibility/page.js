import LegalPage, { legalMetadata } from "@/components/legal/LegalPage";

export const metadata = legalMetadata("accessibility");

export default function Page() {
  return <LegalPage pageKey="accessibility" />;
}
