import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/notion");

export default function Page() {
  return <SeoPage path="/compare/notion" />;
}
