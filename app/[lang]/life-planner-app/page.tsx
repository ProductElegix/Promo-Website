import { AppLandingPage, appLandingMetadata } from "@/components/ui/AppLandingPage";

export const generateMetadata = appLandingMetadata("life-planner-app");

export default function Page() {
  return <AppLandingPage slug="life-planner-app" />;
}
