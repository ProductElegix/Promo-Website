import { SeoPage, seoPageMetadata } from "@/components/ui/SeoPage";

export const generateMetadata = seoPageMetadata("/tools/wheel-of-life-calculator");

export default function Page() {
  return <SeoPage path="/tools/wheel-of-life-calculator" />;
}
