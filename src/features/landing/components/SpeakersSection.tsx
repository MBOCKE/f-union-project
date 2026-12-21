import { Container } from "@/core/components/Container";
import dotMap from "@/core/assets/Dot Map.png";

export const SpeakersSection = () => (
  <section id="speakers" className="bg-white">
    <div className="relative overflow-hidden bg-fu-purple py-20 text-white">
      <div className="absolute inset-0 z-0 opacity-30">
        <img
          src={dotMap.src}
          alt=""
          className="h-full w-full scale-125 object-cover object-center mix-blend-overlay md:scale-100"
        />
      </div>
      <Container className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/75">
          F-UNION Africa Summit 2027
        </p>
        <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">
          Intervenantes 2027
        </h2>
        <p className="mt-5 text-lg leading-7 text-white/90 md:text-xl">
          Les profils seront publiés après confirmation des intervenantes et
          validation de leurs informations.
        </p>
      </Container>
    </div>
  </section>
);
