import type { Metadata } from "next";
import { Container } from "@/core/components/Container";
import { DownloadButton } from "@/features/communique/components/DownloadButton";

import { getCommuniqueContent } from '@/lib/notion';

export const metadata: Metadata = {
  title: "Espace presse",
  description:
    "Communiqués et ressources à destination des médias du F-UNION Africa Summit 2027.",
};

export default async function CommuniquePressePage() {
  const content = await getCommuniqueContent();
  const pdfUrl = '/api/notion-pdf';

  return (
    <main className="bg-[#f9fafb] min-h-screen">
      <header className="bg-summit-dark pb-12 pt-32 text-white">
        <Container>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/70">
            F-UNION Africa Summit 2027
          </p>
          <h1 className="mt-3 text-4xl font-black md:text-6xl">Espace presse</h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-white/80">
            Communiqués et ressources à destination des médias.
          </p>
        </Container>
      </header>

      {/* Main Communique Section */}
      <section className="relative py-12 md:py-20">
        <Container>
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-black leading-tight text-summit-dark md:text-5xl">
                {content.header}
              </h2>
              {content.unavailable && (
                <p
                  role="alert"
                  className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-900"
                >
                  Le dossier de presse ne peut pas être chargé pour le
                  moment. L&apos;équipe doit vérifier la connexion au contenu
                  et l&apos;accès de l&apos;intégration Notion.
                </p>
              )}
              {content.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-lg leading-relaxed text-gray-600 ${
                    index === 0 ? 'text-xl font-medium text-gray-800' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {content.hasPdf && (
              <DownloadButton
                fileUrl={pdfUrl}
                fileName="COMMUNIQUE-DE-PRESSE-F-UNION.pdf"
              />
            )}
          </div>
        </Container>
      </section>
    </main>
  );
}
