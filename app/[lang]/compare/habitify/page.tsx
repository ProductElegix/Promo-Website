import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/habitify");

export default function Page() {
  return <SeoPage path="/compare/habitify" />;
}
