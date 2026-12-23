import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intervenantes 2027",
  description:
    "La page des intervenantes du F-UNION Africa Summit 2027 est temporairement indisponible.",
};

export default function SpeakersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
