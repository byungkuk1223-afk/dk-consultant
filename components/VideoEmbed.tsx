"use client";
// YouTube video with click-to-play: until the visitor presses the button only our own still image is shown and nothing is
// requested from YouTube. The privacy policy (section 9) says so; keep it true when changing this component.
import { useState } from "react";
import { useI18n } from "@/lib/i18n";

export interface Video {
  id: string; // YouTube video id
  image: string; // 16:9 still in /public
  title: string; // in the language of the page
  length: string; // m:ss
}

/** Company introduction, on the home page and on /about. */
const INTRO = { id: "C30Tx91vbMs", image: "/img/site/video-dkc-intro.jpg", length: "1:30" };

export default function VideoEmbed({ id, image, title, length }: Video) {
  const { lang, tr } = useI18n();
  const [playing, setPlaying] = useState(false);
  return (
    <div className="video-embed">
      {playing ? (
        <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=${lang}`}
          ref={(el) => el?.focus()} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={tr("Play video: {title} ({length})", { title, length })}>
          <img src={image} alt="" width={1280} height={720} loading="lazy" />
          <span className="video-play">
            <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden><path d="M0 0v16l14-8z" fill="currentColor" /></svg>
            {tr("Play video")} <span>{length}</span>
          </span>
        </button>
      )}
    </div>
  );
}

export function IntroVideo() {
  const { tr } = useI18n();
  return <VideoEmbed {...INTRO} title={tr("Introduction to DK Consultants (DKC)")} />;
}
