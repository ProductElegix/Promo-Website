import { AppLandingPage, appLandingMetadata } from "@/components/ui/AppLandingPage";

export const generateMetadata = appLandingMetadata("wheel-of-life-app");

export default function Page() {
  return <AppLandingPage slug="wheel-of-life-app" />;
}
