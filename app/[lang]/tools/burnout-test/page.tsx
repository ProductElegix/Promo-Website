import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/tools/burnout-test");

export default function Page() {
  return <SeoPage path="/tools/burnout-test" />;
}
