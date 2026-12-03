import { AppLandingPage, appLandingMetadata } from "@/components/ui/AppLandingPage";

export const generateMetadata = appLandingMetadata("burnout-prevention-app");

export default function Page() {
  return <AppLandingPage slug="burnout-prevention-app" />;
}
