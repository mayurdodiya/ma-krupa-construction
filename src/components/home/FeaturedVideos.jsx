import { Play } from 'lucide-react';
import { site } from '@/lib/site';
import { Reveal, RevealGroup, RevealItem } from '@/components/common/Reveal';

/**
 * "Project Films" — two featured videos shown side by side on the home page.
 * Entries live in `site.json` → `featuredVideos`; add or remove an entry there
 * and the grid adapts. Videos use native controls (click to play, with sound)
 * and only load metadata up front so the page stays light.
 */
export function FeaturedVideos() {
  const videos = site.featuredVideos ?? [];
  if (videos.length === 0) return null;

  return (
    <section id="films" className="relative py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">
            <span className="h-px w-8 bg-brand-500" />
            Project Films
          </p>
          <h2 className="mt-4 h-section text-balance">
            See Our Work <span className="italic text-brand-500">In Motion</span>
          </h2>
          <p className="mt-5 text-[15px] leading-[1.85] text-ink-600 sm:text-base">
            Walk through our latest developments and get a feel for the way {site.shortName} designs and builds.
          </p>
        </Reveal>

        <RevealGroup className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 lg:gap-8">
          {videos.map((v) => (
            <RevealItem key={v.id}>
              <figure className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft">
                <div className="relative aspect-video bg-ink-950">
                  <video
                    className="h-full w-full object-cover"
                    src={`${v.video}#t=0.1`}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={v.title}
                  />
                </div>
                <figcaption className="p-5 sm:p-6">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">
                    <Play className="h-3 w-3" />
                    {v.label}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl text-ink-900">{v.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{v.note}</p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
