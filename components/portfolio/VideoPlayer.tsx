"use client";

import { useEffect, useRef, useState } from "react";
import Pedra from "@/components/portfolio/Pedra";
import { waLink, works } from "@/data/portfolio";
import { textos, type Idioma } from "@/data/textos";

// Um único <dialog> para todos os vídeos da página. Os botões com data-video abrem o player;
// o vídeo (uns 10 MB) só é baixado quando alguém pede para ver.
export default function VideoPlayer({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].player;
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<{ src: string; film?: string; title: string; href: string; text: string } | null>(null);

  const [desktop, setDesktop] = useState(false);
  const film = desktop ? undefined : current?.film;

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest<HTMLElement>("[data-video]");
      if (!button) return;
      event.preventDefault();
      const src = button.dataset.video!;
      setDesktop(false);
      setCurrent({ src, film: works.find((item) => item.video === src)?.film, title: button.dataset.title ?? "", href: button.dataset.href ?? "", text: button.dataset.text ?? "" });
      dialog.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className={film ? "player tema-noite player-vertical" : "player tema-noite"}
      aria-label={current ? `${t.video}: ${current.title}` : t.video}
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
                  {t.abrir} ↗
                </a>
              )}
              <button type="button" onClick={close} aria-label={t.fechar}>
                ✕
              </button>
            </span>
          </div>
          <video key={film ?? current.src} src={film ?? current.src} controls autoPlay playsInline muted={!film} preload="metadata" />
          {current.film && (
            <button className="player-alternar" type="button" onClick={() => setDesktop(!desktop)}>
              {film ? t.desktop : t.filme}
            </button>
          )}
          <div className="player-pe">
            {current.text && <p>{current.text}</p>}
            <Pedra peso="forte" ponta="zap" href={waLink(t.zap(current.title))} target="_blank" rel="noopener">
              {t.quero}
            </Pedra>
          </div>
        </div>
      )}
    </dialog>
  );
}
