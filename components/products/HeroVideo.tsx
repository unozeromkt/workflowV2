"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import styles from "./HeroVideo.module.css";

type HeroVideoProps = {
  src: string;
  poster: string;
  captions?: string;
  productName?: string;
};

export function HeroVideo({ src, poster, captions, productName = "AIBot24" }: HeroVideoProps) {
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

  const actionLabel = error ? "Reintentar reproducción del video" : ended ? `Volver a reproducir el video de ${productName}` : `Reproducir video de ${productName}`;

  return (
    <div className={styles.frame}>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- Render the real Spanish caption track only when its URL is provided; never fabricate a subtitle asset. */}
      <video ref={video} className={styles.video} src={src} poster={poster} width={1280} height={720} preload="none" playsInline controls={started} tabIndex={started ? 0 : -1} onEnded={handleEnd} onError={handleError} aria-label={`Video de presentación de ${productName}`}>
        {captions && <track kind="captions" src={captions} srcLang="es" label="Español" default />}
        Tu navegador no puede reproducir este video.
      </video>
      {!started && (
        <div className={styles.overlay}>
          <img className={styles.poster} src={poster} alt="" width={1280} height={720} />
          <div className={styles.shade} aria-hidden="true" />
          <div className={styles.invitation} data-motion-paused={motionPaused}>
            <span className={`${styles.ring} ${styles.ringOne}`} aria-hidden="true" />
            <span className={`${styles.ring} ${styles.ringTwo}`} aria-hidden="true" />
            <span className={`${styles.ring} ${styles.ringThree}`} aria-hidden="true" />
            <button type="button" className={styles.playButton} onClick={startVideo} disabled={starting} aria-label={starting ? "Cargando video" : actionLabel} aria-describedby={error || starting ? statusId : undefined}>
              {error || ended ? <RotateCcw size={24} strokeWidth={1.8} aria-hidden="true" /> : <Play className={styles.playIcon} size={24} fill="currentColor" strokeWidth={1.4} aria-hidden="true" />}
            </button>
          </div>
          <button type="button" className={styles.motionButton} onClick={() => setMotionPaused((paused) => !paused)}>
            {motionPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            {motionPaused ? "Activar animación" : "Pausar animación"}
          </button>
          {error && <p className={styles.status} id={statusId} role="alert">No se pudo reproducir el video. Pulsa el botón para reintentarlo.</p>}
          {starting && <p className={styles.status} id={statusId} role="status">Preparando el video…</p>}
        </div>
      )}
    </div>
  );
}
