import type { Metadata } from "next";
import { LandingScreen } from "@/features/landing/screens/LandingScreen";

export const metadata: Metadata = {
  title: "F-UNION Africa Summit 2027",
  description:
    "Le rendez-vous des femmes qui bâtissent l’Afrique de demain. Douala, 14–15 mai 2027.",
};

export default function Home() {
  return <LandingScreen />;
}