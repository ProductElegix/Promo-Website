import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/daylio");

export default function Page() {
  return <SeoPage path="/compare/daylio" />;
}
