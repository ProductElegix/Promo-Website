import { AppLandingPage, appLandingMetadata } from "@/components/ui/AppLandingPage";

export const generateMetadata = appLandingMetadata("life-balance-app");

export default function Page() {
  return <AppLandingPage slug="life-balance-app" />;
}
