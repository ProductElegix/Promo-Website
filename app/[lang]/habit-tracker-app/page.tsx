import { AppLandingPage, appLandingMetadata } from "@/components/ui/AppLandingPage";

export const generateMetadata = appLandingMetadata("habit-tracker-app");

export default function Page() {
  return <AppLandingPage slug="habit-tracker-app" />;
}
