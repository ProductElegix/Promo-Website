import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/habitica");

export default function Page() {
  return <SeoPage path="/compare/habitica" />;
}
