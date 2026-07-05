import { useEffect, useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

type Background = "light" | "dark" | "alpha";

const BACKGROUND_OPTIONS: {
  value: Background;
  label: string;
  swatchClassName: string;
}[] = [
  { value: "light", label: "Light", swatchClassName: "bg-white" },
  { value: "dark", label: "Dark", swatchClassName: "bg-zinc-900" },
  { value: "alpha", label: "Alpha", swatchClassName: "bg-alpha-grid" },
];

const STAGE_BACKGROUND_CLASS: Record<Background, string> = {
  light: "bg-white",
  dark: "bg-zinc-900",
  alpha: "bg-alpha-grid",
};

export function VideoPreview() {
  const [background, setBackground] = useState<Background>("alpha");
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAutoPlay(!query.matches);
    const handleChange = (event: MediaQueryListEvent) => {
      setAutoPlay(!event.matches);
    };
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return (
    <section className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 px-4 py-3">
        <ToggleGroup
          value={[background]}
          onValueChange={(next) => {
            if (next.length > 0) {
              setBackground(next[0] as Background);
            }
          }}
          className="gap-1.5"
        >
          {BACKGROUND_OPTIONS.map((option) => (
            <ToggleGroupItem
              key={option.value}
              value={option.value}
              aria-label={`${option.label} background`}
              className={cn(
                "size-8 rounded-md border border-zinc-700 p-0 data-[state=on]:ring-2 data-[state=on]:ring-amber-400 data-[state=on]:ring-offset-2 data-[state=on]:ring-offset-zinc-950",
                option.swatchClassName,
              )}
            />
          ))}
        </ToggleGroup>
        <span className="font-mono text-xs tracking-wide text-zinc-400 uppercase">
          1000 × 1000 · ~5s loop
        </span>
      </div>

      <div
        className={cn(
          "grid place-items-center p-6 transition-colors",
          STAGE_BACKGROUND_CLASS[background],
        )}
      >
        <video
          className="aspect-square w-full max-w-md object-contain"
          autoPlay={autoPlay}
          loop
          muted
          playsInline
          controls={!autoPlay}
          preload="auto"
          poster="/assets/exported/poster.png"
        >
          <source
            src="/dist/video/lp-hero-loop.mov"
            type='video/quicktime; codecs="hvc1"'
          />
          <source src="/dist/video/lp-hero-loop.webm" type="video/webm" />
          <source src="/dist/video/lp-hero-loop.mp4" type="video/mp4" />
        </video>
      </div>

      <p className="border-t border-zinc-800 px-4 py-2 font-mono text-[11px] text-zinc-500">
        lp-hero-loop · mov / webm / mp4
      </p>
    </section>
  );
}
