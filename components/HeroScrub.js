"use client";

import { useEffect, useRef } from "react";

const DESKTOP_QUERY = "(min-width: 1024px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Vidéo du héros : la caméra avance dans la pièce.
// - Ordinateur : le héros est épinglé (hauteur réservée en CSS, voir globals.css) et la
//   progression du défilement pilote les messages, puis la vidéo dès qu'elle est chargée.
// - Mobile : la vidéo joue une seule fois, puis reste sur sa dernière image.
// Avec « réduire les animations », rien ne s'active : le héros reste la photo fixe.
export default function HeroScrub({ src, mobileSrc, className = "" }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const hero = video?.closest("[data-hero]");
    const pinned = hero?.querySelector("[data-hero-pinned]");
    if (!video || !hero || !pinned) return undefined;
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return undefined;

    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const startedOnDesktop = desktopQuery.matches;
    const saveData = Boolean(navigator.connection?.saveData);
    const firstBeat = hero.querySelector("[data-hero-beat='1']");
    let cancelled = false;
    let videoReady = false;
    let objectUrl = null;
    let frameId = 0;
    let smoothed = 0;

    // --- Progression du défilement (ordinateur) -----------------------------------
    const tick = () => {
      const distance = hero.offsetHeight - pinned.offsetHeight;
      const raw = distance > 0 ? -hero.getBoundingClientRect().top / distance : 0;
      const progress = Math.min(1, Math.max(0, raw));

      hero.style.setProperty("--p", progress.toFixed(4));
      // Une fois effacé, le premier message ne doit plus être cliquable ni atteignable au clavier.
      if (firstBeat) firstBeat.inert = progress > 0.22;

      if (videoReady) {
        // Lissage : la caméra rattrape le défilement au lieu de sauter d'une image à l'autre.
        smoothed += (progress - smoothed) * 0.14;
        if (Math.abs(progress - smoothed) < 0.0005) smoothed = progress;

        const target = smoothed * Math.max(0, video.duration - 0.05);
        if (!video.seeking && Math.abs(video.currentTime - target) > 0.01) {
          video.currentTime = target;
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
    };

    let heroVisible = false;
    const syncLoop = () => {
      stopLoop();
      if (heroVisible && desktopQuery.matches) {
        frameId = requestAnimationFrame(tick);
      } else {
        // Hors séquence (mobile, héros hors écran) : retour à l'état de départ.
        hero.style.setProperty("--p", "0");
        if (firstBeat) firstBeat.inert = false;
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      if (heroVisible && desktopQuery.matches) {
        if (!frameId) frameId = requestAnimationFrame(tick);
      } else {
        stopLoop();
      }
    });
    observer.observe(hero);
    desktopQuery.addEventListener("change", syncLoop);

    // --- Vidéo -------------------------------------------------------------------
    const loadDesktopVideo = async () => {
      // Fichier chargé en entier avant usage : aucun accès réseau pendant le défilement.
      const response = await fetch(src);
      if (!response.ok) return;
      const blob = await response.blob();
      if (cancelled) return;

      objectUrl = URL.createObjectURL(blob);
      video.preload = "auto";
      video.src = objectUrl;
      video.load();
      await new Promise((resolve, reject) => {
        video.addEventListener("loadeddata", resolve, { once: true });
        video.addEventListener("error", reject, { once: true });
      });
      if (cancelled) return;

      videoReady = true;
      video.dataset.ready = "true";
      hero.dataset.scrub = "on";
    };

    const revealOnPlay = () => {
      video.dataset.ready = "true";
    };

    const playMobileVideo = () => {
      if (!mobileSrc) return;
      video.addEventListener("playing", revealOnPlay, { once: true });
      video.src = mobileSrc;
      video.play().catch(() => {
        // Lecture automatique refusée (économie d'énergie, etc.) : on garde la photo.
      });
    };

    // On laisse d'abord la photo s'afficher, puis on charge la vidéo.
    const begin = () => {
      if (cancelled || saveData) return;
      if (startedOnDesktop) loadDesktopVideo().catch(() => {});
      else playMobileVideo();
    };
    const hasIdleCallback = typeof window.requestIdleCallback === "function";
    const idleId = hasIdleCallback
      ? window.requestIdleCallback(begin, { timeout: 1500 })
      : window.setTimeout(begin, 400);

    return () => {
      cancelled = true;
      if (hasIdleCallback) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      stopLoop();
      observer.disconnect();
      desktopQuery.removeEventListener("change", syncLoop);
      video.removeEventListener("playing", revealOnPlay);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      delete hero.dataset.scrub;
      hero.style.removeProperty("--p");
      if (firstBeat) firstBeat.inert = false;
    };
  }, [src, mobileSrc]);

  return (
    <video
      ref={videoRef}
      muted
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      className={`pointer-events-none opacity-0 transition-opacity duration-700 ease-out data-[ready=true]:opacity-100 ${className}`}
    />
  );
}
