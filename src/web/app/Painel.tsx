/**
 * Painel do apresentador: o slide no ar, os controles, o tempo com a barra de ritmo,
 * a fala, o próximo slide e a linha do tempo com todos os slides agrupados por parte.
 * A barra traz o seletor de tema da família (spec 0015) ao lado do seletor de proporção,
 * escondido no servidor de leitura, que não grava.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { Apresentacao, Colecao } from "../../slides/types.ts";
import { useApresentacao, useServidorEditavel } from "./dados.ts";
import { avancar, voltar } from "./navegacao.ts";
import { COR_PADRAO, Desenho, Lupa, type Ferramenta } from "./Desenho.tsx";
import { ferramentaDaTecla, Paleta } from "./Paleta.tsx";
import { Palco } from "./Palco.tsx";
import { Icone } from "./Icone.tsx";
import { Exportar } from "./Exportar.tsx";
import { Marcadores } from "./Marcadores.tsx";
import { dimensoes, Quadro } from "./Quadro.tsx";
import { registro } from "./temas.ts";
import { speakerNote } from "./pecas.tsx";
import { campoDePagina } from "../../slides/pagina.ts";
import { SeletorProporcao, type Proporcao } from "./SeletorProporcao.tsx";
import { SeletorTema } from "./SeletorTema.tsx";

/** Tempo decorrido guardado no navegador, para sobreviver a uma recarga da página. */
interface Tempo {
  /** Momento em que o cronômetro foi ligado, ou `null` quando está parado. */
  inicio: number | null;
  /** Milissegundos somados antes da última pausa. */
  acumulado: number;
}

const doisDigitos = (n: number) => String(Math.floor(n)).padStart(2, "0");
/** Formata milissegundos como `mm:ss` ou `h:mm:ss`. */
const relogio = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return s >= 3600 ? `${Math.floor(s / 3600)}:${doisDigitos((s % 3600) / 60)}:${doisDigitos(s % 60)}` : `${doisDigitos(s / 60)}:${doisDigitos(s % 60)}`;
};
/** Escreve uma duração em minutos inteiros, para frases como "2 min adiantado". */
const emMinutos = (ms: number) => {
  const minutos = Math.round(Math.abs(ms) / 60_000);
  return minutos < 1 ? "menos de 1 min" : `${minutos} min`;
};
const hora = (instante: number) => new Date(instante).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

/** Cronômetro com pausa, guardado por apresentação. */
function useCronometro(id: string) {
  const chave = `slidesfy:tempo:${id}`;
  const [tempo, setTempo] = useState<Tempo>(() => {
    try { return JSON.parse(localStorage.getItem(chave) ?? "") as Tempo; } catch { return { inicio: null, acumulado: 0 }; }
  });
  const [agora, setAgora] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setAgora(Date.now()), 500); return () => clearInterval(t); }, []);
  useEffect(() => { localStorage.setItem(chave, JSON.stringify(tempo)); }, [chave, tempo]);
  const decorrido = tempo.acumulado + (tempo.inicio ? agora - tempo.inicio : 0);
  return {
    decorrido,
    agora,
    rodando: tempo.inicio !== null,
    iniciado: tempo.inicio !== null || tempo.acumulado > 0,
    alternar: () => setTempo((t) => (t.inicio ? { inicio: null, acumulado: t.acumulado + Date.now() - t.inicio } : { inicio: Date.now(), acumulado: t.acumulado })),
    zerar: () => setTempo({ inicio: null, acumulado: 0 }),
  };
}

/** Agrupa os slides em blocos seguidos da mesma parte, com o nome de cada bloco. */
function agrupar(a: Apresentacao) {
  const grupos: { nome: string; indices: number[] }[] = [];
  a.slides.forEach((slide, i) => {
    const ultimo = grupos[grupos.length - 1];
    const nome = slide.parte >= 0 ? a.partes[slide.parte]! : (slide.continuacao?.origem ?? i) === 0 ? "Abertura" : "Fecho";
    if (ultimo && ultimo.nome === nome) ultimo.indices.push(i);
    else grupos.push({ nome, indices: [i] });
  });
  return grupos;
}

export function Painel({ id, colecao, base = `/${encodeURIComponent(id)}` }: { id: string; colecao: Colecao; base?: string }) {
  const { apresentacao, erro, estado, ir, conectado, desenhos, riscar, apagar, limpar, ponteiro, apontar, inserirLousa, removerLousa, trocarProporcao, trocarTema, rolagens, rolar } = useApresentacao(id);
  const editavel = useServidorEditavel();
  const trocandoProporcao = useRef(false);
  const selecionarProporcao = async (proporcao: Proporcao) => {
    if (trocandoProporcao.current) return;
    trocandoProporcao.current = true;
    try { await trocarProporcao(proporcao); }
    catch (e) { alert((e as Error).message); }
    finally { trocandoProporcao.current = false; }
  };
  const [criandoLousa, setCriandoLousa] = useState(false);
  const novaLousa = (depois: number) => {
    if (criandoLousa) return;
    setCriandoLousa(true);
    inserirLousa(depois).catch((e: Error) => alert(e.message)).finally(() => setCriandoLousa(false));
  };
  const [ferramenta, setFerramenta] = useState<Ferramenta>("caneta");
  const [cor, setCor] = useState(COR_PADRAO);
  const [espessura, setEspessura] = useState(8);
  const cronometro = useCronometro(id);
  const linha = useRef<HTMLElement>(null);
  const grupos = useMemo(() => (apresentacao ? agrupar(apresentacao) : []), [apresentacao]);

  useEffect(() => {
    if (!apresentacao) return;
    document.title = "Slidesfy";
    const tecla = (e: KeyboardEvent) => {
      // Typing in a text box never triggers the presenter keys.
      if ((e.target as HTMLElement).closest?.("input, textarea, [contenteditable], .exportar, .seletor-proporcao, .seletor-tema")) return;
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).tagName === "SELECT") return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); ir(avancar(apresentacao, estado)); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); ir(voltar(apresentacao, estado)); }
      else if (e.key === "Home") ir({ i: 0, p: 0 });
      else if (e.key === "End") ir({ i: apresentacao.slides.length - 1, p: 0 });
      else if (e.key === "t" || e.key === "T") cronometro.alternar();
      else if (e.key === "Delete" || e.key === "Backspace") limpar(estado.i);
      else if (e.key === "l" || e.key === "L") novaLousa(estado.i);
      else if (ferramentaDaTecla(e.key)) {
        const nova = ferramentaDaTecla(e.key)!;
        setFerramenta(nova);
        if (nova !== "laser" && nova !== "lupa") apontar(null);
      }
      else if (e.key === "f" || e.key === "F") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.();
      }
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [apresentacao, estado, ir, cronometro, limpar, apontar]);

  // Mantém o slide atual à vista na linha do tempo. Rola só a faixa da linha do tempo:
  // o scrollIntoView também rolava a página, e no celular cada avanço descia a tela até a linha.
  useEffect(() => {
    // The timeline itself is the strip that scrolls; the current thumbnail is centered in it.
    const faixa = linha.current;
    const mini = faixa?.querySelector<HTMLElement>(".mini.atual");
    if (!faixa || !mini || faixa.scrollWidth <= faixa.clientWidth) return;
    const caixa = faixa.getBoundingClientRect();
    const alvo = mini.getBoundingClientRect();
    faixa.scrollTo({ left: faixa.scrollLeft + alvo.left - caixa.left - (caixa.width - alvo.width) / 2, behavior: "smooth" });
  }, [estado.i]);

  if (erro) return <p className="aviso">{erro}</p>;
  if (!apresentacao) return <p className="aviso">Carregando o painel.</p>;

  const total = apresentacao.slides.length;
  const slide = apresentacao.slides[estado.i];
  if (!slide) return <p className="aviso">Esta apresentação ainda não tem slides.</p>;
  const temaDoSlide = registro[slide.tema]?.def;
  const proximo = apresentacao.slides[estado.i + 1];
  const fala = speakerNote(slide);
  // News address of a page or screenshot slide, shown only here (spec 0014).
  const fonte = slide.layout === "pagina" || slide.layout === "captura"
    ? String(slide.campos["fonte"] ?? "").trim() || (slide.layout === "pagina" ? campoDePagina(slide.campos["pagina"])?.src ?? "" : "")
    : "";
  const grupoAtual = grupos.findIndex((g) => g.indices.includes(estado.i));

  // Ritmo: o plano distribui a duração prevista igualmente entre os slides.
  const duracao = colecao.duracaoMinutos * 60_000;
  const fracaoDoSlide = total > 1 ? estado.i / (total - 1) : 0;
  const previsto = duracao * fracaoDoSlide;
  const folga = previsto - cronometro.decorrido;
  const fracaoDoTempo = duracao ? Math.min(1, cronometro.decorrido / duracao) : 0;
  const restante = duracao - cronometro.decorrido;
  const estadoDoRitmo = !cronometro.iniciado ? "parado" : Math.abs(folga) < 45_000 ? "no-ritmo" : folga > 0 ? "adiantado" : "atrasado";
  const fraseDoRitmo = {
    parado: "O cronômetro ainda não começou",
    "no-ritmo": "No ritmo previsto",
    adiantado: `${emMinutos(folga)} adiantado`,
    atrasado: `${emMinutos(folga)} atrasado`,
  }[estadoDoRitmo];

  /** Alterna a tela cheia do painel. */
  const telaCheia = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };
  const abrirPublico = () => window.open(base || "/", "slidesfy-publico", "popup,width=1280,height=720");

  return (
    <main className="painel">
      <header className="barra">
        <a className="origem" href="/" title={colecao.titulo}><Icone nome="biblioteca" />Slidesfy</a>
        <div className="identidade">
          {apresentacao.etiqueta && <p>{apresentacao.etiqueta}</p>}
          <h1>{apresentacao.titulo}</h1>
        </div>
        <p className={`ligacao ${conectado ? "" : "fora"}`} role="status"><Icone nome={conectado ? "sincronizado" : "desconectado"} tamanho={16} />{conectado ? "Janelas sincronizadas" : "Reconectando ao servidor"}</p>
        {editavel && <SeletorTema apresentacao={apresentacao} indice={estado.i} aoTrocar={trocarTema} />}
        <SeletorProporcao valor={apresentacao.proporcao} opcoes={[...(registro[apresentacao.tema]?.def.proporcoes ?? [])]} aoTrocar={selecionarProporcao} />
        <Exportar key={id} id={id} />
        <button type="button" className="botao" onClick={telaCheia} title="Tecla F, ou dois cliques no slide"><Icone nome="tela-cheia" />Tela cheia</button>
        <button type="button" className="botao" onClick={abrirPublico}><Icone nome="janela" />Abrir janela do público</button>
      </header>

      <div className="mesa">
        <section className="no-ar" aria-label="Slide no ar">
          <div className="titulo-do-bloco">
            <h2><Icone nome="no-ar" tamanho={16} />No ar</h2>
            <p className="num">Slide {estado.i + 1} de {total}</p>
          </div>
          <div className="quadro" onDoubleClick={telaCheia} title="Anote com as ferramentas da paleta: as marcas aparecem também na janela do público. O botão direito apaga as anotações do slide. Dois cliques alternam a tela cheia.">
            <Palco {...dimensoes(slide)}>
              <Quadro apresentacao={apresentacao} slide={slide} posicao={estado.i + 1} passo={estado.p} marcarCamera marcarEstouro ativo rolagem={rolagens[estado.i]} aoRolar={(y) => rolar(estado.i, y)} />
              <Lupa ponteiro={ponteiro}>
                <Quadro apresentacao={apresentacao} slide={slide} posicao={estado.i + 1} passo={estado.p} rolagem={rolagens[estado.i]} />
              </Lupa>
              <Desenho
                {...dimensoes(slide)}
                tracos={desenhos[estado.i]}
                ferramenta={ferramenta}
                cor={cor}
                espessura={espessura}
                ponteiro={ponteiro}
                aoRiscar={(t) => riscar(estado.i, t)}
                aoApagar={(idDoTraco) => apagar(estado.i, idDoTraco)}
                aoLimpar={() => limpar(estado.i)}
                aoApontar={apontar}
              />
            </Palco>
          </div>
          <p className="origem-do-slide">
            <Icone nome="slides" tamanho={14} />
            Tema {temaDoSlide?.nome ?? slide.tema}, layout {slide.layout || "sem nome"}, em {slide.proporcao}
          </p>
          {fonte && (
            <p className="fonte-do-slide">
              Fonte: {/^https?:\/\//i.test(fonte) ? <a href={fonte} target="_blank" rel="noopener noreferrer">{fonte}</a> : fonte}
              {slide.layout === "captura" && <span> · role com ↑ ↓, PageUp, PageDown, Home, End ou a roda do mouse</span>}
            </p>
          )}
          <Paleta
            ferramenta={ferramenta}
            cor={cor}
            espessura={espessura}
            aoEscolher={(f) => { setFerramenta(f); if (f !== "laser" && f !== "lupa") apontar(null); }}
            aoEscolherCor={(c) => { setCor(c); if (ferramenta === "mao" || ferramenta === "borracha" || ferramenta === "laser" || ferramenta === "lupa") setFerramenta("caneta"); }}
            aoEscolherEspessura={setEspessura}
            aoLimpar={() => limpar(estado.i)}
            temDesenho={(desenhos[estado.i]?.length ?? 0) > 0}
          />
          {slide.avisos.length > 0 && <ul className="avisos">{slide.avisos.map((aviso, k) => <li key={k}><Icone nome="aviso" tamanho={16} />{aviso}</li>)}</ul>}
          <div className="transporte" role="group" aria-label="Controles da apresentação">
            <button type="button" className="tecla" onClick={() => ir(voltar(apresentacao, estado))} disabled={estado.i === 0 && estado.p === 0} title="Voltar (seta para a esquerda)">
              <Icone nome="voltar" tamanho={20} />
              <span className="tecla-rotulo">Voltar</span>
              <kbd>←</kbd>
            </button>
            <button type="button" className="tecla primaria" onClick={() => ir(avancar(apresentacao, estado))} disabled={estado.i === total - 1 && estado.p >= slide.passos}>
              <span className="tecla-texto">
                <span>{estado.p < slide.passos ? "Próximo item" : "Avançar"}</span>
                <span className="num tecla-detalhe">{slide.passos > 0 ? `item ${Math.min(estado.p + 1, slide.passos)} de ${slide.passos}` : "seta para a direita ou espaço"}</span>
              </span>
              <Icone nome="avancar" tamanho={28} />
            </button>
            <button type="button" className="tecla nova-lousa-tecla" onClick={() => novaLousa(estado.i)} disabled={criandoLousa} title="Insere uma lousa depois deste slide (L). O desenho fica salvo no slidesfy.json">
              <Icone nome="mais" tamanho={20} />
              <span className="tecla-rotulo">Nova lousa</span>
              <kbd>L</kbd>
            </button>
          </div>
        </section>

        <aside className="lateral">
          <section className={`tempo ritmo-${estadoDoRitmo}`} aria-label="Tempo">
            <div className="titulo-do-bloco">
              <h2><Icone nome="relogio" tamanho={16} />Tempo</h2>
              <p className="estado-do-ritmo" role="status"><span aria-hidden="true" />{duracao > 0 || !cronometro.iniciado ? fraseDoRitmo : "Cronômetro ligado"}</p>
            </div>
            {/* Três leituras lado a lado, cada uma com o rótulo em cima: o que passou, o que falta e a hora do relógio. */}
            <dl className={`leituras ${duracao > 0 ? "com-meta" : ""}`}>
              <div className="leitura principal">
                <dt>Decorrido</dt>
                <dd className="num" aria-label={`Tempo decorrido: ${relogio(cronometro.decorrido)}`}>{relogio(cronometro.decorrido)}</dd>
              </div>
              {duracao > 0 && (
                <div className="leitura">
                  <dt>{!cronometro.iniciado ? "Previsto" : restante >= 0 ? "Restam" : "Passou"}</dt>
                  <dd className="num">{!cronometro.iniciado ? `${colecao.duracaoMinutos} min` : emMinutos(restante)}</dd>
                </div>
              )}
              <div className="leitura">
                <dt>Hora local</dt>
                <dd className="num">{hora(cronometro.agora)}</dd>
              </div>
            </dl>
            {duracao > 0 && (
              <div className="regua" aria-hidden="true">
                <div className="regua-trilho">
                  <span className="regua-tempo" style={{ transform: `scaleX(${fracaoDoTempo})` }} />
                  <span className="regua-slide" style={{ left: `${fracaoDoSlide * 100}%` }} />
                </div>
                <div className="regua-legenda">
                  <span className="chave-tempo">Tempo decorrido</span>
                  <span className="chave-slide">Onde este slide deveria estar</span>
                </div>
              </div>
            )}
            <div className="acoes-do-tempo">
              <button type="button" className={`botao ${cronometro.rodando ? "" : "realce"}`} onClick={cronometro.alternar} title="Tecla T"><Icone nome={cronometro.rodando ? "pausar" : "iniciar"} />{cronometro.rodando ? "Pausar" : cronometro.iniciado ? "Continuar" : "Iniciar o cronômetro"}</button>
              <button type="button" className="botao discreto" onClick={cronometro.zerar} disabled={!cronometro.iniciado}><Icone nome="zerar" />Zerar</button>
            </div>
          </section>

          <section className="fala" aria-label="Fala">
            <h2><Icone nome="fala" tamanho={16} />Fala deste slide</h2>
            <p>{fala || "Este slide não tem nota de fala."}</p>
          </section>

          <section className="seguinte" aria-label="Próximos slides">
            <h2><Icone nome="seguinte" tamanho={16} />A seguir</h2>
            {proximo ? (
              <div className="seguintes">
                {[estado.i + 1, estado.i + 2].filter((i) => i < total).map((i) => (
                  <figure key={i}>
                    <div className="quadro">
                      <Palco {...dimensoes(apresentacao.slides[i])}>
                        <Quadro apresentacao={apresentacao} slide={apresentacao.slides[i]!} posicao={i + 1} marcarEstouro />
                      </Palco>
                    </div>
                    <figcaption className="num">Slide {i + 1}</figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <p className="vazio">Este é o último slide da apresentação.</p>
            )}
          </section>
        </aside>
      </div>

      <nav className="linha" aria-label="Linha do tempo da apresentação" ref={linha}>
        <ol className="partes">
          {grupos.map((grupo, g) => {
            const primeiro = grupo.indices[0]!;
            const feitos = grupo.indices.filter((i) => i < estado.i).length + (g === grupoAtual ? 1 : 0);
            const andamento = g < grupoAtual ? 1 : g > grupoAtual ? 0 : feitos / grupo.indices.length;
            const quando = duracao && total > 1 ? Math.round((duracao * primeiro) / (total - 1) / 60_000) : null;
            return (
              <li key={g} className={`parte ${g === grupoAtual ? "atual" : g < grupoAtual ? "feita" : ""}`} style={{ flexGrow: grupo.indices.length }}>
                <div className="trilho"><span style={{ transform: `scaleX(${andamento})` }} /></div>
                <div className="parte-cabeca">
                  <h3>{grupo.nome}</h3>
                  <p className="num">
                    {grupo.indices.length === 1 ? "1 slide" : `${grupo.indices.length} slides`}
                    {quando !== null && `, aos ${quando} min`}
                  </p>
                </div>
                <ol className="quadros">
                  {grupo.indices.map((i) => (
                    <li key={i}>
                      <button
                        type="button"
                        className={`mini ${i === estado.i ? "atual" : i < estado.i ? "visto" : ""} ${apresentacao.slides[i]!.avisos.length ? "com-aviso" : ""}`}
                        onClick={() => ir({ i, p: 0 })}
                        aria-label={`Ir para o slide ${i + 1}`}
                        aria-current={i === estado.i ? "step" : undefined}
                      >
                        <Palco {...dimensoes(apresentacao.slides[i])}>
                          <Quadro apresentacao={apresentacao} slide={apresentacao.slides[i]!} posicao={i + 1} marcarEstouro />
                        </Palco>
                        <span className="num">{i + 1}</span>
                      </button>
                      {apresentacao.slides[i]!.layout === "lousa" && (
                        <button
                          type="button"
                          className="remover-lousa"
                          onClick={() => {
                            if (!confirm(`Remover a lousa do slide ${i + 1} e o desenho dela?`)) return;
                            removerLousa(i).catch((e: Error) => alert(e.message));
                          }}
                          title={`Remover a lousa do slide ${i + 1}`}
                          aria-label={`Remover a lousa do slide ${i + 1}`}
                        >
                          <Icone nome="limpar" tamanho={13} />
                        </button>
                      )}
                      <button
                        type="button"
                        className="nova-lousa"
                        onClick={() => novaLousa(i)}
                        disabled={criandoLousa}
                        title={`Inserir uma lousa depois do slide ${i + 1}`}
                        aria-label={`Inserir uma lousa depois do slide ${i + 1}`}
                      >
                        <Icone nome="mais" tamanho={14} />
                      </button>
                    </li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ol>
        <Marcadores
          linha={linha}
          real={estado.i}
          previsto={cronometro.iniciado && duracao > 0 && total > 1 ? Math.min(total - 1, (cronometro.decorrido / duracao) * (total - 1)) : null}
          rotuloPrevisto={`Previsto aos ${relogio(cronometro.decorrido)}`}
          versao={Math.floor(cronometro.decorrido / 1000)}
        />
      </nav>
    </main>
  );
}
