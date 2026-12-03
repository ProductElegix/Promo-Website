import { AppLandingPage, appLandingMetadata } from "@/components/ui/AppLandingPage";

export const generateMetadata = appLandingMetadata("weekly-review-app");

export default function Page() {
  return <AppLandingPage slug="weekly-review-app" />;
}
