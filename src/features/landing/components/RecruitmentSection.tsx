import { CheckCircle2 } from "lucide-react";
import { Button } from "@/core/components/Button";
import { Container } from "@/core/components/Container";
import { sharedBenefits } from "@/features/recruitment/constants/roles";
import { getRecruitmentDeadline } from "@/features/recruitment/constants/recruitment";
import dotMap from "@/core/assets/Dot Map.png";

const deadlineLabel = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(getRecruitmentDeadline());

export const RecruitmentSection = () => {
  return (
    <section id="recrutement" className="bg-[#f9fafb]">
      <div className="bg-[#2d0a54] text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img src={dotMap.src} alt="" className="w-full h-full object-cover object-center scale-125 md:scale-100 mix-blend-overlay" />
        </div>
        <Container className="relative z-10 text-center flex flex-col items-center justify-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#d9c8ff]">
            F-UNION Africa Summit 2027
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black mb-6 tracking-tight drop-shadow-md">
            Contribuez au Summit
          </h2>
          <p className="text-xl md:text-2xl lg:text-[1.35rem] font-bold text-white max-w-3xl px-4 leading-snug">
            Découvrez les missions bénévoles et leurs conditions sur la page de
            recrutement.
          </p>

        </Container>
      </div>

      <Container className="py-12 md:py-16">
        <h3 className="text-center text-2xl font-black text-summit-dark md:text-3xl">
          Une mission utile, une expérience qui compte.
        </h3>

        <div className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sharedBenefits.map((benefit) => (
            <article
              key={benefit}
              className="rounded-2xl border border-[#eadff9] bg-white p-6"
            >
              <CheckCircle2 aria-hidden="true" className="h-7 w-7 text-[#845ec2]" />
              <p className="mt-4 font-bold leading-relaxed text-summit-dark">
                {benefit}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          <p role="status" className="max-w-2xl text-sm font-medium text-gray-600">
            La campagne actuelle est clôturée depuis le {deadlineLabel}. Aucune
            nouvelle campagne de recrutement n&apos;est ouverte pour le moment.
          </p>
          <Button href="/recrutement" variant="navy">
            Consulter les missions
          </Button>
        </div>
      </Container>
    </section>
  );
};
