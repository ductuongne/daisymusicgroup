const platforms = [
  "Spotify", "Apple Music", "TikTok", "YouTube", "Amazon Music",
  "Deezer", "SoundCloud", "Tidal", "Pandora", "VEVO",
  "Meta", "KKBOX", "Beatport", "Audiomack", "Boomplay",
];

const PlatformMarquee = () => {
  const doubled = [...platforms, ...platforms];

  return (
    <section className="overflow-hidden border-y border-border bg-background py-14">
      <div className="text-center">
        <h2 className="font-script text-3xl text-primary sm:text-4xl">Music Distribution Platforms</h2>
      </div>

      <div className="relative mt-10 overflow-hidden">
        <div className="platform-marquee">
          {doubled.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="shrink-0 rounded-xl bg-muted px-6 py-3 font-display text-sm font-semibold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Second row scrolling opposite direction */}
      <div className="relative mt-4 overflow-hidden">
        <div className="platform-marquee" style={{ animationDirection: "reverse" }}>
          {doubled.map((name, i) => (
            <span
              key={`rev-${name}-${i}`}
              className="shrink-0 rounded-xl bg-muted px-6 py-3 font-display text-sm font-semibold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformMarquee;
