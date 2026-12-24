import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/finch");

export default function Page() {
  return <SeoPage path="/compare/finch" />;
}
