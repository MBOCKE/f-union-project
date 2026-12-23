"use client"
import { Fragment, useState, useEffect } from "react";
import { Container } from "@/core/components/Container";
import heroImage from "@/core/assets/heroImage.png"
import doualaLogo from "@/core/assets/doualaLogo.png"
import dateLogo from "@/core/assets/dateLogo.png"
import { NewsletterSignupButton } from "@/features/newsletter/components/NewsletterSignupButton";



export const HeroSection = () => {
  const [currentTime, setCurrentTime] = useState<number | null>(null);

  useEffect(() => {
    const updateTime = () => setCurrentTime(Date.now());
    updateTime();
    const interval = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const summitStart = Date.UTC(2027, 4, 13, 23);
  const summitEnd = Date.UTC(2027, 4, 15, 23);
  const isSummitLive =
    currentTime !== null && currentTime >= summitStart && currentTime < summitEnd;
  const countdownParts =
    currentTime !== null && currentTime < summitStart
      ? [
          {
            label: "jours",
            value: Math.floor((summitStart - currentTime) / 86_400_000),
          },
          {
            label: "heures",
            value: Math.floor(((summitStart - currentTime) % 86_400_000) / 3_600_000),
          },
          {
            label: "minutes",
            value: Math.floor(((summitStart - currentTime) % 3_600_000) / 60_000),
          },
          {
            label: "secondes",
            value: Math.floor(((summitStart - currentTime) % 60_000) / 1000),
          },
        ]
      : null;

  return (
    <section className="relative min-h-[70vh] flex flex-col pb-16 bg-summit-dark overflow-hidden">

      <div className="absolute inset-0 z-0 bg-black">
        <img src={heroImage.src} alt="heroImage" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <div className="absolute inset-y-0 right-0 w-[70%] bg-gradient-to-l from-[#3a2051]/40 to-transparent z-10"></div>
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-summit-dark via-summit-dark/90 to-transparent z-10"></div>
      </div>

      <Container className="relative z-20 flex-1 flex flex-col justify-center w-full pt-24 md:pt-32 pb-12">
        <div className="text-white max-w-4xl">
          <h2 className="text-[#845ec2] font-black uppercase text-xl md:text-2xl mb-4 leading-tight">
            #NextAfrica2035
          </h2>

          <h1 className="text-4xl sm:text-5xl md:text-[5.5rem] font-black leading-[1.1] md:leading-[1.05] tracking-tight">
            F-UNION AFRICA<br />
          </h1>
          <h1 className="text-3xl sm:text-4xl md:text-[4.5rem] font-black mb-8 leading-[1.1] md:leading-[1.05] tracking-tight">
            SUMMIT 2027
          </h1>

          <p className="text-xl md:text-2xl text-[#b39ddb] font-medium mb-4 max-w-lg leading-snug">
            La visibilité comme levier de transformation économique.
          </p>

          <p className="text-lg md:text-xl text-white/90 font-medium mb-10 max-w-lg leading-snug">
            Construire l&apos;Afrique de 2035 en amplifiant le leadership{" "}
            <span className="text-[#b39ddb] font-bold">féminin.</span>
          </p>

          <div className="mb-8">
            {isSummitLive ? (
              <span role="status" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-fu-pink px-5 text-sm font-bold uppercase tracking-wider text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                En direct
              </span>
            ) : countdownParts ? (
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/90">
                  Le Summit commence dans
                </p>
                <div
                  role="timer"
                  aria-label="Compte à rebours avant le début du Summit"
                  className="mt-3 flex max-w-lg items-start gap-1 sm:gap-3"
                >
                  {countdownParts.map(({ label, value }, index) => (
                    <Fragment key={label}>
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="pt-1 text-xl font-black leading-none text-[#D9C5FF] sm:text-3xl"
                        >
                          :
                        </span>
                      )}
                      <div className="min-w-0 flex-1 text-center">
                        <div className="text-xl font-black tabular-nums text-[#D9C5FF] sm:text-3xl">
                          {String(value).padStart(2, "0")}
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-wide text-white/75 sm:text-xs">
                          {label}
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

        </div>
      </Container>


      <Container className="relative z-20 mt-auto">
        <div className="grid grid-cols-2 gap-6 text-white md:grid-cols-3">

          {/* Location */}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 flex items-center justify-center shrink-0">
              <img src={doualaLogo.src} alt="doualaLogo" className="w-6 h-full" />
            </div>
            <div className="font-bold text-sm md:text-lg leading-tight">
              Douala /<br />
              Cameroun
            </div>
          </div>

          {/* Date */}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 flex items-center justify-center shrink-0">
              <img src={dateLogo.src} alt="dateLogo" className="w-full h-full object-cover" />
            </div>
            <div className="font-bold text-sm md:text-lg leading-tight">
              14 – 15<br />
              mai 2027
            </div>
          </div>

          <div className="col-span-2 flex items-center justify-center md:col-span-1 md:justify-end">
            <NewsletterSignupButton variant="purple" className="w-full md:w-auto">
              Être informée de l’ouverture
            </NewsletterSignupButton>
          </div>

        </div>
      </Container>

      {/* Navigation Arrows (Left/Right) - Absolutely positioned */}
      {/* <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-summit-dark border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors z-30">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>

      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-summit-purple flex items-center justify-center text-white hover:bg-summit-purple/80 transition-colors z-30">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button> */}

    </section>
  );
};
