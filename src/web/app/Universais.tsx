/**
 * Universal layouts, valid in every theme: full screen video, embedded post (tweet) and audio.
 * Embeds load only where the slide is live (audience window and the presenter current slide);
 * thumbnails and print show a still frame or a card, so the timeline never loads dozens of iframes.
 */
import { useEffect, useRef, useState } from "react";
import { campoDeMidia } from "../../slides/midia.ts";
import { idDoTweet, idDoYoutube } from "../../slides/universais.ts";
import { dd, enderecoDaMidia, t, type Ctx } from "./pecas.tsx";
import "./universais.css";

/** Slide number in the corner opposite the camera, the same on every universal layout. */
const Numero = ({ ctx }: { ctx: Ctx }) => <span className="universal-numero">{dd(ctx.posicao)} / {ctx.total}</span>;

/** Full screen video: a project file, a video URL or a YouTube link. */
export function Video({ c, ctx }: { c: Record<string, unknown>; ctx: Ctx }) {
  const midia = campoDeMidia(c.video);
  const youtube = midia ? idDoYoutube(midia.src) : null;
  const som = c.som === true;
  const inicio = Number(c.inicio) > 0 ? Math.floor(Number(c.inicio)) : 0;
  let conteudo = <div className="universal-vazio">Vídeo</div>;
  if (midia && youtube) {
    const params = new URLSearchParams({ autoplay: "1", mute: som ? "0" : "1", controls: "0", loop: "1", playlist: youtube, modestbranding: "1", rel: "0", playsinline: "1", ...(inicio ? { start: String(inicio) } : {}) });
    conteudo = ctx.ativo
      ? <iframe className="video-tela" src={`https://www.youtube-nocookie.com/embed/${youtube}?${params}`} title={midia.alt || "Vídeo do YouTube"} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      : <img className="video-tela" src={`https://img.youtube.com/vi/${youtube}/hqdefault.jpg`} alt={midia.alt} />;
  } else if (midia) {
    const src = enderecoDaMidia(ctx, midia.src) + (inicio ? `#t=${inicio}` : "");
    conteudo = <video key={src + String(ctx.ativo)} className="video-tela" src={src} autoPlay={ctx.ativo} muted={!som || !ctx.ativo} loop playsInline preload="metadata" aria-label={midia.alt || undefined} />;
  }
  const legenda = t(c.legenda) || midia?.legenda || "";
  return (
    <section className="universal universal-video" aria-label={legenda || "Vídeo"}>
      {conteudo}
      {(legenda || midia?.credito) && <p className="universal-legenda">{legenda}{midia?.credito && <small>{midia.credito}</small>}</p>}
    </section>
  );
}

declare global {
  interface Window { twttr?: { widgets?: { createTweet: (id: string, el: HTMLElement, opcoes: Record<string, unknown>) => Promise<HTMLElement | undefined> } } }
}

/** Loads the X embed script once. */
let script: Promise<void> | null = null;
const carregarScriptDoX = () =>
  (script ??= new Promise<void>((pronto, falha) => {
    const s = document.createElement("script");
    s.src = "https://platform.twitter.com/widgets.js";
    s.async = true;
    s.onload = () => pronto();
    s.onerror = () => falha(new Error("widgets.js"));
    document.head.appendChild(s);
  }));

/** Embedded post in the middle of a black stage with faint motion. */
export function Tweet({ c, ctx }: { c: Record<string, unknown>; ctx: Ctx }) {
  const endereco = t(c.tweet);
  const id = idDoTweet(endereco);
  const lugar = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState<"carregando" | "pronto" | "falhou">("carregando");
  useEffect(() => {
    if (!ctx.ativo || !id || !lugar.current) return;
    let vivo = true;
    lugar.current.innerHTML = "";
    carregarScriptDoX()
      .then(() => window.twttr?.widgets?.createTweet(id, lugar.current!, { theme: "dark", align: "center", dnt: true, conversation: "none" }))
      .then((el) => vivo && setEstado(el ? "pronto" : "falhou"))
      .catch(() => vivo && setEstado("falhou"));
    return () => { vivo = false; };
  }, [ctx.ativo, id]);
  const usuario = endereco.match(/(?:x|twitter)\.com\/([^/]+)\//)?.[1];
  return (
    <section className="universal universal-escuro universal-tweet" aria-label="Post">
      <div className="universal-brilho" aria-hidden="true" />
      {ctx.ativo && id ? <div className="tweet-lugar" ref={lugar} /> : null}
      {(!ctx.ativo || !id || estado !== "pronto") && (
        <div className="tweet-cartao">
          <span className="tweet-marca" aria-hidden="true">𝕏</span>
          <p>{id ? (estado === "falhou" ? "O post não carregou. Confira a conexão." : `Post de @${usuario ?? "x"}`) : "Link do post ausente ou inválido"}</p>
          {id && <small>{endereco}</small>}
        </div>
      )}
      {t(c.legenda) && <p className="universal-legenda">{t(c.legenda)}</p>}
      <Numero ctx={ctx} />
    </section>
  );
}

/** Audio stage: title, support line and quiet bars that move while the slide is live. The Quadro plays the audio. */
export function Audio({ c, ctx }: { c: Record<string, unknown>; ctx: Ctx }) {
  const midia = campoDeMidia(c.audio);
  return (
    <section className="universal universal-escuro universal-audio" aria-label={t(c.titulo) || "Áudio"}>
      <div className="universal-brilho" aria-hidden="true" />
      <div className="audio-conteudo">
        <div className={`audio-barras ${ctx.ativo ? "tocando" : ""}`} aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => <span key={i} style={{ animationDelay: `${(i % 5) * 0.17}s` }} />)}
        </div>
        <h2>{t(c.titulo)}</h2>
        {t(c.apoio) && <p>{t(c.apoio)}</p>}
        {midia?.credito && <small>{midia.credito}</small>}
      </div>
      <Numero ctx={ctx} />
    </section>
  );
}
