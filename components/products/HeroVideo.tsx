"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import styles from "./HeroVideo.module.css";
import { translator, type Locale } from "@/data/locale";

type HeroVideoProps = {
  locale: Locale;
  src: string;
  poster: string;
  englishSubtitles: string;
  productName?: string;
};

export function HeroVideo({ locale, src, poster, englishSubtitles, productName = "AIBot24" }: HeroVideoProps) {
  const t = translator(locale);
  const video = useRef<HTMLVideoElement>(null);
  const statusId = useId();
  const [started, setStarted] = useState(false);
  const [starting, setStarting] = useState(false);
  const [ended, setEnded] = useState(false);
  const [error, setError] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    if (started) video.current?.focus({ preventScroll: true });
  }, [started]);

  async function startVideo() {
    const player = video.current;
    if (!player || starting) return;
    setStarting(true);
    setError(false);
    try {
      if (player.error) player.load();
      if (player.ended) player.currentTime = 0;
      await player.play();
      setStarted(true);
      setEnded(false);
    } catch {
      setError(true);
      setStarted(false);
    } finally {
      setStarting(false);
    }
  }

  function handleEnd() {
    setStarted(false);
    setStarting(false);
    setEnded(true);
  }

  function handleError() {
    setStarted(false);
    setStarting(false);
    setError(true);
  }

  const actionLabel = error ? t("Reintentar reproducción del video", "Retry video playback") : ended ? t(`Volver a reproducir el video de ${productName}`, `Replay the ${productName} video`) : t(`Reproducir video de ${productName}`, `Play the ${productName} video`);

  return (
    <div className={styles.frame}>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- The original audio is Spanish. The English track translates the narration. */}
      <video ref={video} className={styles.video} src={src} poster={poster} width={1280} height={720} preload="none" playsInline controls={started} tabIndex={started ? 0 : -1} onEnded={handleEnd} onError={handleError} aria-label={t(`Video de presentación de ${productName}`, `${productName} introduction video`)}>
        <track kind="subtitles" src={englishSubtitles} srcLang="en" label="English" default={locale === "en"} />
        {t("Tu navegador no puede reproducir este video. ", "Your browser cannot play this video. ")}
      </video>
      {!started && (
        <div className={styles.overlay}>
          <img className={styles.poster} src={poster} alt="" width={1280} height={720} />
          <div className={styles.shade} aria-hidden="true" />
          <div className={styles.invitation} data-motion-paused={motionPaused}>
            <span className={`${styles.ring} ${styles.ringOne}`} aria-hidden="true" />
            <span className={`${styles.ring} ${styles.ringTwo}`} aria-hidden="true" />
            <span className={`${styles.ring} ${styles.ringThree}`} aria-hidden="true" />
            <button type="button" className={styles.playButton} onClick={startVideo} disabled={starting} aria-label={starting ? t("Cargando video", "Loading video") : actionLabel} aria-describedby={error || starting ? statusId : undefined}>
              {error || ended ? <RotateCcw size={24} strokeWidth={1.8} aria-hidden="true" /> : <Play className={styles.playIcon} size={24} fill="currentColor" strokeWidth={1.4} aria-hidden="true" />}
            </button>
          </div>
          <button type="button" className={styles.motionButton} onClick={() => setMotionPaused((paused) => !paused)}>
            {motionPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            {motionPaused ? t("Activar animación", "Resume animation") : t("Pausar animación", "Pause animation")}
          </button>
          {error && <p className={styles.status} id={statusId} role="alert">{t("No se pudo reproducir el video. Pulsa el botón para reintentarlo.", "The video could not play. Press the button to try again.")}</p>}
          {starting && <p className={styles.status} id={statusId} role="status">{t("Preparando el video…", "Preparing the video…")}</p>}
        </div>
      )}
    </div>
  );
}
