"use client";

import { ExternalLink, Play } from "lucide-react";
import { useState } from "react";

type ReelsSectionProps = {
  reels: string[];
};

export function ReelsSection({ reels }: ReelsSectionProps) {
  const [active, setActive] = useState<string | null>(null);

  if (reels.length === 0) {
    return null;
  }

  return (
    <section className="bg-mist py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-fern">Watch the feel</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">See the MTB Shirt in motion</h2>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {reels.map((reel, index) => (
            <div key={reel} className="mx-auto w-full max-w-[300px]">
              <div className="rounded-[2rem] border-[10px] border-ink bg-ink p-2 shadow-soft">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.4rem] bg-white">
                  {active === reel && getPlayableReel(reel).type === "video" ? (
                    <video src={getPlayableReel(reel).src} className="h-full w-full object-cover" controls playsInline autoPlay />
                  ) : active === reel && getPlayableReel(reel).type === "embed" ? (
                    <iframe
                      src={getPlayableReel(reel).src}
                      title={`Product reel ${index + 1}`}
                      className="h-full w-full"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : getPlayableReel(reel).type === "external" ? (
                    <a
                      href={reel}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-ink to-fern p-6 text-center text-white"
                      aria-label={`Open product reel ${index + 1}`}
                    >
                      <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-ink shadow-lg">
                        <ExternalLink size={28} />
                      </span>
                      <span className="text-sm font-black leading-6">Open reel video</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActive(reel)}
                      className="grid h-full w-full place-items-center bg-gradient-to-br from-ink to-fern text-white"
                      aria-label={`Play product reel ${index + 1}`}
                    >
                      <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-ink shadow-lg">
                        <Play size={28} fill="currentColor" />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function getPlayableReel(reel: string): { type: "video" | "embed" | "external"; src: string } {
  const trimmed = reel.trim();

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: "video", src: trimmed };
  }

  const youtubeId = getYoutubeId(trimmed);
  if (youtubeId) {
    return { type: "embed", src: `https://www.youtube.com/embed/${youtubeId}` };
  }

  const vimeoId = getVimeoId(trimmed);
  if (vimeoId) {
    return { type: "embed", src: `https://player.vimeo.com/video/${vimeoId}` };
  }

  return { type: "external", src: trimmed };
}

function getYoutubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return parsed.pathname.replace("/", "");
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/shorts/")) return parsed.pathname.split("/")[2];
      if (parsed.pathname.startsWith("/embed/")) return parsed.pathname.split("/")[2];
      return parsed.searchParams.get("v");
    }
  } catch {
    return null;
  }

  return null;
}

function getVimeoId(url: string) {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("vimeo.com")) return null;
    return parsed.pathname.split("/").filter(Boolean).at(-1) || null;
  } catch {
    return null;
  }
}
