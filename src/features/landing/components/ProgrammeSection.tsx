import { Container } from "@/core/components/Container";

const events = [
  {
    label: "Rencontre",
    title: "Paris",
    date: "20 mars 2027",
    location: "Paris",
    details: "Les informations pratiques seront communiquées prochainement.",
  },
  {
    label: "Coffee Talk",
    title: "Coffee Talk",
    date: "13 mai 2027",
    location: "Lieu à confirmer",
    details: "Les informations pratiques seront communiquées prochainement.",
  },
  {
    label: "F-UNION Africa Summit",
    title: "Douala",
    date: "14–15 mai 2027",
    location: "Douala, Cameroun",
    details: "Le programme détaillé sera publié après validation.",
  },
];

export const ProgrammeSection = () => (
  <section id="programme" className="bg-white">
    <div className="bg-fu-navy py-16 text-white md:py-20">
      <Container className="text-center">
        <h2 className="text-4xl font-black tracking-tight md:text-6xl">
          Les rendez-vous 2027
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-7 text-white/80 md:text-xl">
          Trois temps forts à Paris et à Douala. Les informations pratiques
          seront précisées au fur et à mesure de leur validation.
        </p>
      </Container>
    </div>

    <Container className="grid gap-6 py-12 md:grid-cols-3 md:py-16">
      {events.map((event) => (
        <article
          key={event.label}
          className="flex min-h-64 flex-col rounded-3xl border border-fu-purple/15 bg-fu-page p-7 shadow-sm"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-fu-purple">
            {event.label}
          </p>
          <h3 className="mt-4 text-2xl font-black text-fu-navy">
            {event.title}
          </h3>
          <p className="mt-2 text-lg font-bold text-fu-pink">{event.date}</p>
          <p className="mt-1 text-sm font-medium text-gray-700">
            {event.location}
          </p>
          <p className="mt-auto pt-6 text-sm leading-6 text-gray-600">
            {event.details}
          </p>
        </article>
      ))}
    </Container>
  </section>
);
