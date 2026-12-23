"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/core/components/Container";
import { NewsletterSignupButton } from "@/features/newsletter/components/NewsletterSignupButton";
import dotMap from "@/core/assets/Dot Map.png";
import day1 from "@/core/assets/day1.jpeg";
import day2 from "@/core/assets/day2.jpeg";
import day3 from "@/core/assets/day 3.jpeg";

type ProgrammeEvent = {
  title: string;
  label: string;
  date: string;
  location: string;
  details: string;
  image: string;
};

const events: ProgrammeEvent[] = [
  {
    label: "Rencontre",
    title: "Paris",
    date: "20 mars 2027",
    location: "Paris",
    details: "Les informations pratiques seront communiquées prochainement.",
    image: day1.src,
  },
  {
    label: "Coffee Talk",
    title: "Coffee Talk",
    date: "13 mai 2027",
    location: "Lieu à confirmer",
    details: "Les informations pratiques seront communiquées prochainement.",
    image: day2.src,
  },
  {
    label: "F-UNION Africa Summit",
    title: "Douala",
    date: "14–15 mai 2027",
    location: "Douala, Cameroun",
    details: "Le programme détaillé sera publié après validation.",
    image: day3.src,
  },
];

const FlipCard = ({ event }: { event: ProgrammeEvent }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isBackFaceVisible = isFlipped || isHovered;

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia("(min-width: 64rem)");
    const syncHoverState = (event: MediaQueryListEvent) => {
      setIsHovered(
        event.matches && Boolean(cardRef.current?.matches(":hover")),
      );
    };

    desktopBreakpoint.addEventListener("change", syncHoverState);
    return () =>
      desktopBreakpoint.removeEventListener("change", syncHoverState);
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative block h-[420px] w-full [perspective:2000px] sm:h-[460px]"
      onMouseEnter={() => {
        if (window.matchMedia("(min-width: 64rem)").matches) {
          setIsHovered(true);
        }
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`relative h-full w-full rounded-[2rem] [transform-style:preserve-3d] motion-reduce:transition-none ${isFlipped ? "[transform:rotateY(180deg)]" : ""} transition-transform duration-700 lg:group-hover:[transform:rotateY(180deg)]`}
      >
        <div
          aria-hidden={isBackFaceVisible}
          inert={isBackFaceVisible}
          className="absolute inset-0 overflow-hidden rounded-[2rem] bg-fu-navy shadow-2xl [backface-visibility:hidden]"
        >
          <img
            src={event.image}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20" />
          <span className="sr-only">
            Image d’archive · 2026
          </span>
          <div className="absolute inset-x-0 bottom-0 p-6 text-left sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/80">
              {event.date}
            </p>
            <h3 className="mt-2 text-3xl font-black leading-tight text-white sm:text-4xl">
              {event.title}
            </h3>
          </div>
          <button
            type="button"
            aria-pressed={isBackFaceVisible}
            aria-label={`${event.title}, ${event.date} — afficher les détails`}
            onClick={() => setIsFlipped(true)}
            className="absolute inset-0 z-10 cursor-pointer rounded-[2rem] bg-transparent focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-fu-pink"
          />
        </div>

        <div
          aria-hidden={!isBackFaceVisible}
          inert={!isBackFaceVisible}
          className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] bg-fu-navy p-6 text-left text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-8"
        >
          <img
            src={event.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-fu-navy/95 to-fu-purple/90" />
          <div className="relative flex h-full flex-col">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">
              {event.label} · F-UNION 2027
            </p>
            <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
              {event.title}
            </h3>
            <p className="mt-3 text-xl font-bold text-[#D9C5FF]">{event.date}</p>
            <p className="mt-2 text-sm font-medium text-white/85">
              {event.location}
            </p>
            <p className="mt-6 text-base leading-7 text-white/90">
              {event.details}
            </p>
            <NewsletterSignupButton
              size="sm"
              className="relative z-20 mt-6 w-fit max-w-full whitespace-nowrap"
              onOpen={() => setIsFlipped(true)}
            >
              Être informée de l’ouverture
            </NewsletterSignupButton>
            <span className="mt-auto pt-6 text-sm font-bold text-white/70 lg:hidden">
              Cliquez ou appuyez pour revenir
            </span>
          </div>
          <button
            type="button"
            aria-pressed={isBackFaceVisible}
            aria-label={`${event.title}, ${event.date} — masquer les détails`}
            onClick={() => setIsFlipped(false)}
            className="absolute inset-0 z-10 cursor-pointer rounded-[2rem] bg-transparent focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-fu-pink"
          />
        </div>
      </div>
    </div>
  );
};

export const ProgrammeSection = () => (
  <section id="programme" className="bg-white">
    <div className="relative overflow-hidden bg-fu-navy py-16 text-white md:py-20">
      <div className="absolute inset-0 z-0 opacity-30">
        <img
          src={dotMap.src}
          alt=""
          className="h-full w-full scale-125 object-cover object-center mix-blend-overlay md:scale-100"
        />
      </div>
      <Container className="relative z-10 text-center">
        <h2 className="text-4xl font-black tracking-tight md:text-6xl">
          Les rendez-vous 2027
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-7 text-white/80 md:text-xl">
          Trois temps forts à Paris et à Douala. Les informations pratiques
          seront précisées au fur et à mesure de leur validation.
        </p>
        {/* Les photos présentées sont des images d’archives de l’édition 2026. */}
      </Container>
    </div>

    <Container className="grid gap-6 py-12 md:grid-cols-3 md:py-16">
      {events.map((event) => (
        <FlipCard key={event.label} event={event} />
      ))}
    </Container>
  </section>
);
