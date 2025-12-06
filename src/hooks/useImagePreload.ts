// src/hooks/useImagePreload.ts
import { useEffect } from "react";

/**
 * Preloads & decodes a list of image URLs.
 * It quietly resolves on error so it never blocks UI forever.
 */
export function useImagePreload(urls: string[] | undefined) {
  useEffect(() => {
    if (!urls || urls.length === 0) return;
    let cancelled = false;
    const imgs: HTMLImageElement[] = [];

    async function loadAll() {
      const promises = urls.map((u) => {
        return new Promise<void>((resolve) => {
          try {
            const img = new Image();
            img.src = u;
            imgs.push(img);

            // Prefer decode() where available: ensures the image is decoded and render-ready
            if ((img as any).decode) {
              (img as any)
                .decode()
                .then(() => { if (!cancelled) resolve(); })
                .catch(() => { if (!cancelled) resolve(); });
            } else {
              img.onload = () => { if (!cancelled) resolve(); };
              img.onerror = () => { if (!cancelled) resolve(); };
            }

            // Safety: fall back if nothing fires
            setTimeout(() => { if (!cancelled) resolve(); }, 5000);
          } catch (e) {
            resolve();
          }
        });
      });

      await Promise.all(promises);
    }

    loadAll();

    return () => {
      cancelled = true;
      imgs.forEach((i) => { i.onload = null; i.onerror = null; });
    };
  }, [JSON.stringify(urls)]);
}
