import { AppLandingPage, appLandingMetadata } from "@/components/ui/AppLandingPage";

export const generateMetadata = appLandingMetadata("work-life-balance-app");

export default function Page() {
  return <AppLandingPage slug="work-life-balance-app" />;
}
