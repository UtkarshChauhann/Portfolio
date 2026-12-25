"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { ProjectScreenshot } from "@/data/projects";

export function ProjectScreenshots({ screenshots, name }: { screenshots: ProjectScreenshot[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [index, setIndex] = useState<number | null>(null);
  const [visibleSlide, setVisibleSlide] = useState(0);
  const requestedSlide = useRef(0);
  const current = index === null ? null : screenshots[index];
  useEffect(() => {
    const gallery = track.current;
    if (!gallery || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.7 || gallery.scrollWidth <= gallery.clientWidth + 1) continue;
        const slide = [...gallery.children].indexOf(entry.target);
        if (slide >= 0) {
          requestedSlide.current = slide;
          setVisibleSlide(slide);
        }
      }
    }, { root: gallery, threshold: 0.7 });
    for (const slide of gallery.children) observer.observe(slide);
    return () => observer.disconnect();
  }, []);

  function moveGallery(direction: number) {
    const gallery = track.current;
    if (!gallery) return;
    const next = Math.max(0, Math.min(screenshots.length - 1, requestedSlide.current + direction));
    const slide = gallery.children[next] as HTMLElement;
    requestedSlide.current = next;
    gallery.scrollTo({ left: slide.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  function step(direction: number) {
    setIndex(value => ((value ?? 0) + direction + screenshots.length) % screenshots.length);
  }

  return <>
    <div className="shot-grid" id={trackId} ref={track}>
      {screenshots.map((shot, position) => <figure key={shot.src}>
        <a className="shot-link" href={shot.src} aria-label={`Enlarge ${name} screenshot: ${shot.label}`}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
            event.preventDefault();
            setIndex(position);
            dialog.current.showModal();
          }}>
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height}
            sizes="(min-width: 1296px) 580px, (min-width: 761px) 46vw, 92vw" />
          <span className="zoom-icon"><Maximize2 size={16} /></span>
        </a>
        <figcaption><strong>{shot.label}</strong><span>{shot.alt}</span></figcaption>
      </figure>)}
    </div>
    {screenshots.length > 1 && <div className="gallery-nav">
      <p role="status">Screenshot <strong>{visibleSlide + 1}</strong> of {screenshots.length}</p>
      <div className="gallery-controls">
        <button type="button" aria-label="Previous gallery screenshot" aria-controls={trackId} aria-disabled={visibleSlide === 0} onClick={() => moveGallery(-1)}><ChevronLeft size={19} /></button>
        <button type="button" aria-label="Next gallery screenshot" aria-controls={trackId} aria-disabled={visibleSlide === screenshots.length - 1} onClick={() => moveGallery(1)}><ChevronRight size={19} /></button>
      </div>
    </div>}
    <noscript><style>{".gallery-nav{display:none!important}"}</style></noscript>
    <dialog ref={dialog} className="shot-dialog" aria-label={`${name} screenshot viewer`}
      onClose={() => setIndex(null)}
      onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
      }}>
      <div className="viewer">
        <div className="viewer-bar">
          <span aria-live="polite">{name} / {current?.label}</span>
          <button type="button" aria-label="Close screenshot viewer" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        {current && <Image key={current.src} src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="(min-width: 1500px) 1400px, 96vw" loading="eager" />}
        <div className="viewer-bar">
          <a href={current?.src}>Open original image</a>
          {screenshots.length > 1 && <div className="viewer-controls">
            <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)}><ChevronLeft /></button>
            <span>{(index ?? 0) + 1} / {screenshots.length}</span>
            <button type="button" aria-label="Next screenshot" onClick={() => step(1)}><ChevronRight /></button>
          </div>}
        </div>
      </div>
    </dialog>
  </>;
}
