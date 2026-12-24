import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/things");

export default function Page() {
  return <SeoPage path="/compare/things" />;
}
