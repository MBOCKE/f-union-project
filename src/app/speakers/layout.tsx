import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intervenantes et intervenants",
  description:
    "Parcourez les profils des intervenantes et intervenants référencés par F-UNION.",
};

export default function SpeakersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
