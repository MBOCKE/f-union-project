import type { Metadata } from "next";
import { Container } from "@/core/components/Container";

export const metadata: Metadata = {
  title: "Programme du Summit 2027",
  description: "Cette page de programme est temporairement masquée.",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-white pb-24 pt-32">
      <Container className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-black text-fu-navy md:text-6xl">
          Cette page est temporairement masquée
        </h1>
        <p className="mt-6 text-lg leading-7 text-gray-700">
          Le programme détaillé du Summit 2027 sera publié ici après validation
          de l&apos;équipe de programmation.
        </p>
      </Container>
    </main>
  );
}
