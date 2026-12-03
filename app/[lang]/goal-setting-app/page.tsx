import { AppLandingPage, appLandingMetadata } from "@/components/ui/AppLandingPage";

export const generateMetadata = appLandingMetadata("goal-setting-app");

export default function Page() {
  return <AppLandingPage slug="goal-setting-app" />;
}
