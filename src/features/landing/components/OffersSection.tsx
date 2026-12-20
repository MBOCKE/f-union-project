"use client";

import { Container } from "@/core/components/Container";
import dotMap from "@/core/assets/Dot Map.png";
import { NewsletterSignupButton } from "@/features/newsletter/components/NewsletterSignupButton";

export const OffersSection = () => {
  return (
    <section id="pass" className="bg-white">
      <div className="relative overflow-hidden bg-gradient-to-r from-[#da291c] to-[#a61c12] py-20 text-white">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src={dotMap.src}
            alt=""
            className="h-full w-full scale-150 object-cover object-center mix-blend-overlay md:scale-100 md:object-contain"
          />
        </div>

        <Container className="relative z-10 flex flex-col items-center justify-center text-center">
          <h2 className="mb-6 text-4xl font-black tracking-tight drop-shadow-md sm:text-5xl md:text-7xl">
            TARIFS 2027 : BIENTÔT
          </h2>
          <p className="mb-4 text-xl font-medium text-white md:text-3xl">
            Inscrivez-vous pour être informée de l&apos;ouverture.
          </p>
        </Container>
      </div>

      <div className="py-16">
        <Container className="flex flex-col items-center text-center">
          <p className="max-w-2xl text-lg leading-8 text-gray-600">
            Les formules et les conditions de vente seront publiées après leur
            validation. Aucune offre 2026 n&apos;est proposée pour le Summit 2027.
          </p>
          <NewsletterSignupButton className="mt-8 inline-flex rounded-full bg-[#2D0A54] px-9 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#43206D] active:scale-95">
            Être informée
          </NewsletterSignupButton>
        </Container>
      </div>
    </section>
  );
};
