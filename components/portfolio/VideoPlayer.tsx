"use client";

import { useEffect, useRef, useState } from "react";

// Um único <dialog> para todos os vídeos da página. Os botões com data-video abrem o player;
// o vídeo (uns 10 MB) só é baixado quando alguém pede para ver.
export default function VideoPlayer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<{ src: string; title: string; href: string } | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest<HTMLElement>("[data-video]");
      if (!button) return;
      event.preventDefault();
      setCurrent({ src: button.dataset.video!, title: button.dataset.title ?? "", href: button.dataset.href ?? "" });
      dialog.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="player"
      aria-label={current ? `Vídeo: ${current.title}` : "Vídeo"}
      onClose={() => setCurrent(null)}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      {current && (
        <div className="player-box">
          <div className="player-head">
            <strong>{current.title}</strong>
            <span className="player-actions">
              {current.href && (
                <a href={current.href} target="_blank" rel="noopener">
                  Abrir site ↗
                </a>
              )}
              <button type="button" onClick={close} aria-label="Fechar vídeo">
                ✕
              </button>
            </span>
          </div>
          <video key={current.src} src={current.src} controls autoPlay playsInline muted preload="metadata" />
        </div>
      )}
    </dialog>
  );
}
