"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Expand, Maximize2, Minimize2, X } from "lucide-react";
import styles from "./ProductGallery.module.css";
import { translator, type Locale } from "@/data/locale";

export type ProductSlide = {
  src: string;
  title: string;
  description: string;
  alt: string;
  width: number;
  height: number;
};

export function ProductGallery({ locale, slides, productName = "AIBot24", compact = false }: { locale: Locale; slides: ProductSlide[]; productName?: string; compact?: boolean }) {
  const t = translator(locale);
  const id = useId();
  const trackId = `${id}-track`;
  const selectId = `${id}-select`;
  const dialogTitleId = `${id}-dialog-title`;
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const zoomTrigger = useRef<HTMLButtonElement>(null);
  const pendingTarget = useRef<number | null>(null);
  const lastSettled = useRef(0);
  const userInitiated = useRef(false);
  const [active, setActive] = useState(0);
  const [settled, setSettled] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const [zoomed, setZoomed] = useState(false);
  const [expanded, setExpanded] = useState(0);

  const nearestSlide = useCallback(() => {
    const viewport = track.current;
    if (!viewport) return 0;
    const center = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
    let nearest = 0;
    let distance = Infinity;
    Array.from(viewport.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const offset = Math.abs(rect.left + rect.width / 2 - center);
      if (offset < distance) {
        nearest = index;
        distance = offset;
      }
    });
    return nearest;
  }, []);

  function goTo(index: number) {
    const viewport = track.current;
    const next = Math.max(0, Math.min(index, slides.length - 1));
    const target = viewport?.children[next];
    if (!viewport || !target) return;
    const left = viewport.scrollLeft + target.getBoundingClientRect().left - viewport.getBoundingClientRect().left;
    if (Math.abs(viewport.scrollLeft - left) < 1) return;
    pendingTarget.current = next;
    userInitiated.current = true;
    setActive(next);
    viewport.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function goRelative(direction: number) {
    goTo((pendingTarget.current ?? nearestSlide()) + direction);
  }

  function handleTrackKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      goRelative(event.key === "ArrowRight" ? 1 : -1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      goTo(event.key === "Home" ? 0 : slides.length - 1);
    }
  }

  function beginDirectScroll() {
    pendingTarget.current = null;
    userInitiated.current = true;
  }

  useEffect(() => {
    const viewport = track.current;
    if (!viewport) return;
    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const supportsScrollEnd = "onscrollend" in viewport;

    function settle() {
      const index = nearestSlide();
      // A scrollend from an interrupted trip must not overwrite a newer target.
      if (pendingTarget.current !== null && pendingTarget.current !== index) return;
      pendingTarget.current = null;
      setActive(index);
      setSettled(index);
      if (userInitiated.current && index !== lastSettled.current) {
        setAnnouncement(translator(locale)(`Vista ${index + 1} de ${slides.length}: ${slides[index].title}.`, `Screenshot ${index + 1} of ${slides.length}: ${slides[index].title}.`));
      }
      lastSettled.current = index;
    }

    function onScroll() {
      if (pendingTarget.current === null && !frame) {
        frame = requestAnimationFrame(() => {
          setActive(nearestSlide());
          frame = 0;
        });
      }
      if (!supportsScrollEnd) {
        clearTimeout(timer);
        timer = setTimeout(settle, 160);
      }
    }

    viewport.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) viewport.addEventListener("scrollend", settle);
    return () => {
      viewport.removeEventListener("scroll", onScroll);
      viewport.removeEventListener("scrollend", settle);
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [slides, nearestSlide, locale]);

  function openImage() {
    setExpanded(pendingTarget.current ?? nearestSlide());
    setZoomed(false);
    dialog.current?.showModal();
    closeButton.current?.focus({ preventScroll: true });
  }

  function closeImage() {
    dialog.current?.close();
  }

  if (slides.length === 0) return null;
  const currentSlide = slides[Math.min(settled, slides.length - 1)];
  const expandedSlide = slides[Math.min(expanded, slides.length - 1)];

  return (
    <section className={`${styles.gallery} ${compact ? styles.fitViewport : ""}`} aria-label={t(`Explora las pantallas de ${productName}`, `Explore ${productName} screenshots`)} aria-roledescription="carrusel">
      <div className={styles.console}>
        <div className={styles.toolbar}>
          <div className={styles.appLabel}><span>{productName}</span><span>{t("/ EXPLORA EL PRODUCTO", "/ EXPLORE THE PRODUCT")}</span></div>
          <div className={styles.controls}>
            <span className={styles.count} aria-hidden="true">{String(active + 1).padStart(2, "0")}<span> / {String(slides.length).padStart(2, "0")}</span></span>
            <button type="button" className={styles.arrowButton} aria-label={t("Captura anterior", "Previous screenshot")} aria-controls={trackId} aria-disabled={active === 0} onClick={() => goRelative(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" className={styles.arrowButton} aria-label={t("Captura siguiente", "Next screenshot")} aria-controls={trackId} aria-disabled={active === slides.length - 1} onClick={() => goRelative(1)}><ChevronRight size={20} aria-hidden="true" /></button>
            <button ref={zoomTrigger} type="button" className={styles.expandButton} onClick={openImage} aria-haspopup="dialog" aria-label={t("Ampliar imagen actual", "Enlarge current image")}><Expand size={17} aria-hidden="true" /><span>{t("Ampliar imagen", "Enlarge image")}</span></button>
          </div>
        </div>

        <div className={styles.consoleBody}>
          <div className={styles.screenFrame}>
            {/* Native scroll containers need keyboard focus. Arrow/Home/End shortcuts apply only to the track itself, never to nested controls. */}
            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex -- Focus enables keyboard access to this named, horizontally scrollable group. */}
            <div ref={track} id={trackId} className={styles.track} tabIndex={0} role="group" aria-label={t("Capturas del producto; usa las flechas para recorrerlas", "Product screenshots. Use the arrow keys to browse.")} onKeyDown={handleTrackKey} onPointerDown={beginDirectScroll} onWheel={beginDirectScroll}>
              {slides.map((slide, index) => (
                <div className={styles.slide} key={slide.src} role="group" aria-roledescription="diapositiva" aria-label={t(`${index + 1} de ${slides.length}: ${slide.title}`, `${index + 1} of ${slides.length}: ${slide.title}`)}>
                  <img src={slide.src} alt={slide.alt} width={slide.width} height={slide.height} loading="lazy" draggable={false} />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.sidebar}>
            <div className={styles.caption}><h3>{currentSlide.title}</h3><p>{currentSlide.description}</p></div>
            <nav className={styles.markers} aria-label={t(`Seleccionar pantalla de ${productName}`, `Select a ${productName} screen`)}>
              {slides.map((slide, index) => <button type="button" key={slide.src} aria-current={active === index ? "true" : undefined} aria-controls={trackId} aria-label={t(`Ver ${slide.title}, captura ${index + 1} de ${slides.length}`, `View ${slide.title}, screenshot ${index + 1} of ${slides.length}`)} onClick={() => goTo(index)}><span className={styles.markerNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span>{slide.title}</span><ChevronRight className={styles.markerArrow} size={15} aria-hidden="true" /></button>)}
            </nav>
            <div className={styles.compactSelector}>
              <label htmlFor={selectId}>{t("Explorar pantalla", "Explore screen")}</label>
              <div className={styles.selectField}>
                <select id={selectId} value={active} aria-controls={trackId} onChange={(event) => goTo(Number(event.target.value))}>
                  {slides.map((slide, index) => <option key={slide.src} value={index}>{String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")} — {slide.title}</option>)}
                </select>
                <ChevronDown size={18} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true">{announcement}</p>

      <dialog ref={dialog} className={styles.dialog} aria-labelledby={dialogTitleId} onClose={() => zoomTrigger.current?.focus({ preventScroll: true })}>
        <div className={styles.dialogToolbar}>
          <div><span>{productName.toUpperCase()}{t(" · VISTA AMPLIADA", " · ENLARGED VIEW")}</span><h3 id={dialogTitleId}>{expandedSlide.title}</h3></div>
          <div className={styles.dialogActions}>
            <button type="button" className={styles.zoomButton} onClick={() => setZoomed(!zoomed)} aria-pressed={zoomed}>{zoomed ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}<span>{zoomed ? t("Ajustar a pantalla", "Fit to screen") : t("Ver a tamaño real", "View actual size")}</span></button>
            <button ref={closeButton} type="button" className={styles.closeButton} aria-label={t("Cerrar imagen ampliada", "Close enlarged image")} onClick={closeImage}><X size={22} aria-hidden="true" /></button>
          </div>
        </div>
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The zoomed image is a native scroll region; focus allows keyboard users to pan it without a pointer. */}
        <div className={`${styles.dialogImage} ${zoomed ? styles.originalSize : ""}`} tabIndex={0} role="group" aria-label={zoomed ? t("Imagen a tamaño real. Desplázate para explorar sus detalles.", "Image shown at actual size. Scroll to explore the details.") : t("Captura ampliada del producto", "Enlarged product screenshot")}><img src={expandedSlide.src} alt={expandedSlide.alt} width={expandedSlide.width} height={expandedSlide.height} /></div>
        <p className={styles.dialogCaption}>{expandedSlide.description}</p>
      </dialog>
    </section>
  );
}
