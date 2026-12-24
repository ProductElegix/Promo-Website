import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/fabulous");

export default function Page() {
  return <SeoPage path="/compare/fabulous" />;
}
