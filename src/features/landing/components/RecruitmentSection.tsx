import Link from "next/link";
import { Container } from "@/core/components/Container";
import dotMap from "@/core/assets/Dot Map.png";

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

      <Container className="pt-16 pb-16">
        <div className="mt-12 flex justify-center">
          <Link href="/recrutement" prefetch={false}>
            <span className="bg-[#2d0a54] text-white px-10 py-3 rounded-full font-bold text-sm tracking-wide shadow-lg hover:bg-[#40157a] transition-colors inline-flex items-center justify-center">
              Découvrir les missions
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
};
