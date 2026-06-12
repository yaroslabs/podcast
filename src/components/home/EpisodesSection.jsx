import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import EpisodeCard from "../episodes/EpisodeCard";

export default function EpisodesSection({ episodes }) {
  return (
    <section id="episodios" className="relative bg-gradient-to-b from-[#f4f7fc] to-white py-24 sm:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Biblioteca de episodios"
          title="Capítulos del Podcast: Hablemos Más."
          description="Cada episodio incluye su grabación y los documentos relacionados. El más reciente aparece primero."
        />

        {episodes.length ? (
          <div className="flex flex-col gap-8">
            {episodes.map((episode, index) => (
              <EpisodeCard key={episode.slug} episode={episode} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-navy-950/15 bg-white p-12 text-center">
            <p className="font-heading text-lg font-bold text-navy-950">Aún no hay episodios publicados</p>
            <p className="mt-2 text-sm text-navy-950/60">
              Agrega una carpeta dentro de <code className="rounded bg-navy-950/5 px-1.5 py-0.5">public/episodios</code>{" "}
              con el audio, la imagen, el texto descriptivo y los documentos PDF correspondientes.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
