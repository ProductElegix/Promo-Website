import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/obsidian");

export default function Page() {
  return <SeoPage path="/compare/obsidian" />;
}
