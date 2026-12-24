import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/compare/todoist");

export default function Page() {
  return <SeoPage path="/compare/todoist" />;
}
