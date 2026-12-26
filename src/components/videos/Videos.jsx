import { VIDEOS } from '@constants/videos/VideoConstants.js';

export default function Videos() {
  if (!VIDEOS.length) return null;
  return (
    <section id="videos" className="below-fold px-5 pb-20 sm:pb-24">
      <div className="mx-auto max-w-shell">
        <h2 className="slant text-5xl sm:text-6xl">Watch</h2>
        <ul className="mt-10 flex flex-wrap items-start gap-4 sm:gap-6">
          {VIDEOS.map((video) => (
            <li
              key={video.id}
              className={video.height > video.width ? 'w-full sm:w-72' : 'w-full lg:w-[38rem]'}
            >
              {/* Nothing but the still is fetched until it is played. */}
              <video
                controls
                playsInline
                preload="none"
                src={video.src}
                poster={video.poster}
                width={video.width}
                height={video.height}
                aria-label={video.title}
                className="h-auto w-full rounded-2xl bg-ink-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500"
              />
              <p className="mt-3 font-semibold">{video.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
