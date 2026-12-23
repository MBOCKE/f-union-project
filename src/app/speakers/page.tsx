import { Container } from "@/core/components/Container";

export default function Page() {
  return (
    <main className="min-h-screen bg-white pb-24 pt-32">
      <Container className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-fu-purple">
          F-UNION Africa Summit 2027
        </p>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-fu-navy md:text-6xl">
          Cette page est temporairement masquée
        </h1>
        <p className="mt-6 text-lg leading-7 text-gray-700">
          Les profils seront publiés ici après confirmation des intervenantes
          et validation de leurs informations.
        </p>
      </Container>
    </main>
  );
}
