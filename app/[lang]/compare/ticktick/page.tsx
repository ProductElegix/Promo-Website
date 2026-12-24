import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/ticktick");

export default function Page() {
  return <SeoPage path="/compare/ticktick" />;
}
