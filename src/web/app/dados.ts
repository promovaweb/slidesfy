/** Busca de dados e sincronia entre janelas pelo WebSocket do servidor. */
import { useCallback, useEffect, useInsertionEffect, useRef, useState } from "react";
import type { Apresentacao, Colecao, Desenhos, Estado, Ponteiro, Rolagens, Traco } from "../../slides/types.ts";
import type { Proporcao } from "../../slides/themes/tipos.ts";
import { limitar } from "./navegacao.ts";
import { projectFontRules } from "./project-style.ts";
import type { TemplateEntry } from "../../slides/templates.ts";

interface RatioUpdate {
  apresentacao: Apresentacao;
  estado: Estado;
  desenhos: Desenhos;
}

/** Carrega a coleção e aplica a cor de destaque dela ao tema. */
export function useColecao(): Colecao | null {
  const [colecao, setColecao] = useState<Colecao | null>(null);
  useEffect(() => {
    fetch("/api/colecao")
      .then((r) => r.json())
      .then((c: Colecao) => {
        document.documentElement.style.setProperty("--ac", c.acento);
        setColecao(c);
      });
  }, []);
  return colecao;
}

/**
 * Carrega uma apresentação e mantém a posição dela igual em todas as janelas.
 * `ir` muda a posição aqui e avisa as outras janelas. Quando o `conteudo.md` muda no disco,
 * o servidor avisa e a apresentação é lida de novo. Os desenhos feitos com o mouse ficam
 * guardados por slide e chegam a todas as janelas: `riscar` envia um traço, `apagar` tira um
 * traço, `limpar` apaga o desenho de um slide. `apontar` mostra o laser ou a lupa nas outras janelas.
 * `rolar` moves the full page screenshot of a slide (layouts captura and pagina) in every window.
 */
export function useApresentacao(id: string, sincronizar = true) {
  const [apresentacao, setApresentacao] = useState<Apresentacao | null>(null);
  const [erro, setErro] = useState("");
  const [estado, setEstado] = useState<Estado>({ i: 0, p: 0 });
  const [conectado, setConectado] = useState(false);
  const [desenhos, setDesenhos] = useState<Desenhos>({});
  const [ponteiro, setPonteiro] = useState<Ponteiro | null>(null);
  const [rolagens, setRolagens] = useState<Rolagens>({});
  /** Pending scroll message, sent at most once per screen frame. */
  const rolagemPendente = useRef<{ s: number; y: number; quadro: number } | null>(null);
  const soquete = useRef<WebSocket | null>(null);
  const requisicao = useRef(0);

  const carregar = useCallback(async () => {
    const atual = ++requisicao.current;
    try {
      const resposta = await fetch(`/api/apresentacoes/${encodeURIComponent(id)}`);
      if (!resposta.ok) throw new Error("Apresentação não encontrada");
      const dados = await resposta.json() as Apresentacao;
      if (atual === requisicao.current) {
        setApresentacao(dados);
        setErro("");
      }
    } catch (e) {
      if (atual === requisicao.current) setErro((e as Error).message);
    }
  }, [id]);

  const aplicarProporcao = useCallback((update: RatioUpdate) => {
    requisicao.current++;
    setApresentacao(update.apresentacao);
    setEstado(update.estado);
    setDesenhos(update.desenhos);
    setPonteiro(null);
    setErro("");
  }, []);

  useEffect(() => { carregar(); }, [carregar]);

  const fontRules = projectFontRules(apresentacao?.estilo);
  useInsertionEffect(() => {
    if (!fontRules) return;
    // Register the faces before Quadro's layout effect measures the slide.
    const sheet = document.createElement("style");
    sheet.textContent = fontRules;
    document.head.append(sheet);
    return () => sheet.remove();
  }, [fontRules]);

  useEffect(() => {
    if (!sincronizar) return;
    let encerrado = false;
    let espera: ReturnType<typeof setTimeout>;
    const conectar = () => {
      const ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws?a=${encodeURIComponent(id)}`);
      soquete.current = ws;
      ws.onopen = () => {
        setConectado(true);
        if (espera !== undefined) void carregar();
      };
      ws.onmessage = (evento) => {
        const dados = JSON.parse(evento.data);
        if (dados.tipo === "vai") setEstado({ i: dados.i, p: dados.p });
        else if (dados.tipo === "proporcao" || dados.tipo === "tema") aplicarProporcao(dados);
        else if (dados.tipo === "conteudo") carregar();
        else if (dados.tipo === "desenhos") setDesenhos(dados.desenhos ?? {});
        else if (dados.tipo === "traco") setDesenhos((d) => comTraco(d, dados.s, dados.traco));
        else if (dados.tipo === "limpa") setDesenhos((d) => semSlide(d, dados.s));
        else if (dados.tipo === "apaga") setDesenhos((d) => semTraco(d, dados.s, dados.id));
        else if (dados.tipo === "ponteiro") setPonteiro(dados.ponteiro ?? null);
        else if (dados.tipo === "rolagem") setRolagens((r) => ({ ...r, [dados.s]: dados.y }));
        else if (dados.tipo === "rolagens") setRolagens(dados.rolagens ?? {});
      };
      ws.onclose = () => {
        setConectado(false);
        if (!encerrado) espera = setTimeout(conectar, 1000);
      };
    };
    conectar();
    return () => {
      encerrado = true;
      clearTimeout(espera);
      soquete.current?.close();
    };
  }, [id, aplicarProporcao, carregar, sincronizar]);

  const ir = useCallback(
    (novo: Estado) => {
      setEstado(novo);
      const ws = soquete.current;
      if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ tipo: "vai", ...novo }));
    },
    [],
  );

  /** Envia uma mensagem ao servidor quando a conexão está aberta. */
  const enviar = useCallback((mensagem: object) => {
    const ws = soquete.current;
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(mensagem));
  }, []);

  const riscar = useCallback((s: number, traco: Traco) => {
    setDesenhos((d) => comTraco(d, s, traco));
    enviar({ tipo: "traco", s, traco });
  }, [enviar]);

  const limpar = useCallback((s: number) => {
    setDesenhos((d) => semSlide(d, s));
    enviar({ tipo: "limpa", s });
  }, [enviar]);

  const posicao = apresentacao ? limitar(apresentacao, estado) : estado;
  const apagar = useCallback((s: number, idDoTraco: string) => {
    setDesenhos((d) => semTraco(d, s, idDoTraco));
    enviar({ tipo: "apaga", s, id: idDoTraco });
  }, [enviar]);

  const apontar = useCallback((novo: Ponteiro | null) => {
    setPonteiro(novo);
    enviar({ tipo: "ponteiro", ponteiro: novo });
  }, [enviar]);

  /** Scrolls the screenshot of slide `s` to `y` slide pixels here and, once per frame, in the other windows. */
  const rolar = useCallback((s: number, y: number) => {
    setRolagens((r) => (r[s] === y ? r : { ...r, [s]: y }));
    const pendente = rolagemPendente.current;
    if (pendente) { pendente.s = s; pendente.y = y; return; }
    const novo = { s, y, quadro: 0 };
    rolagemPendente.current = novo;
    novo.quadro = requestAnimationFrame(() => {
      rolagemPendente.current = null;
      enviar({ tipo: "rolagem", s: novo.s, y: novo.y });
    });
  }, [enviar]);

  /** Saves the project's ratio. Live windows apply the same server snapshot. */
  const trocarProporcao = useCallback(async (proporcao: Proporcao) => {
    const resposta = await fetch(`/api/apresentacoes/${encodeURIComponent(id)}/proporcao`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ proporcao }),
    });
    if (!resposta.ok) throw new Error((await resposta.json().catch(() => ({}))).erro ?? "Não foi possível trocar a proporção");
    if (soquete.current?.readyState !== WebSocket.OPEN) aplicarProporcao(await resposta.json() as RatioUpdate);
  }, [id, aplicarProporcao]);

  /** Saves the project's theme (a theme of its family, spec 0015). Live windows apply the same server snapshot. */
  const trocarTema = useCallback(async (tema: string) => {
    const resposta = await fetch(`/api/apresentacoes/${encodeURIComponent(id)}/tema`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ tema }),
    });
    if (!resposta.ok) throw new Error((await resposta.json().catch(() => ({}))).erro ?? "Não foi possível trocar o tema");
    if (soquete.current?.readyState !== WebSocket.OPEN) aplicarProporcao(await resposta.json() as RatioUpdate);
  }, [id, aplicarProporcao]);

  /** Inserts a whiteboard after slide `depois`, reloads the presentation and goes to the new slide. */
  const inserirLousa = useCallback(async (depois: number) => {
    const resposta = await fetch(`/api/apresentacoes/${encodeURIComponent(id)}/lousas`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ depois }),
    });
    if (!resposta.ok) throw new Error((await resposta.json().catch(() => ({}))).erro ?? "Não foi possível criar a lousa");
    const { indice } = (await resposta.json()) as { indice: number };
    await carregar();
    ir({ i: indice, p: 0 });
  }, [id, carregar, ir]);

  /** Removes the whiteboard slide `indice`, reloads the presentation and keeps the presenter on a valid slide. */
  const removerLousa = useCallback(async (indice: number) => {
    const resposta = await fetch(`/api/apresentacoes/${encodeURIComponent(id)}/lousas/${indice}`, { method: "DELETE" });
    if (!resposta.ok) throw new Error((await resposta.json().catch(() => ({}))).erro ?? "Não foi possível remover a lousa");
    await carregar();
    if (posicao.i >= indice) ir({ i: Math.max(0, posicao.i - (posicao.i > indice || posicao.i > 0 ? 1 : 0)), p: 0 });
  }, [id, carregar, ir, posicao.i]);

  return { apresentacao, erro, estado: posicao, ir, conectado, desenhos, riscar, apagar, limpar, ponteiro, apontar, inserirLousa, removerLousa, trocarProporcao, trocarTema, rolagens, rolar };
}

/** Whether the server writes the project: false on the static render server, which hides editing controls. */
export function useServidorEditavel(): boolean {
  const [editavel, setEditavel] = useState(false);
  useEffect(() => {
    let vivo = true;
    fetch("/api/servidor")
      .then((r) => (r.ok ? r.json() : { editavel: false }))
      .catch(() => ({ editavel: false }))
      .then((dados: { editavel?: boolean }) => { if (vivo) setEditavel(dados.editavel === true); });
    return () => { vivo = false; };
  }, []);
  return editavel;
}

/** Devolve os desenhos com o traço atualizado, ou acrescentado, no slide `s`. */
function comTraco(desenhos: Desenhos, s: number, traco: Traco): Desenhos {
  const tracos = desenhos[s] ?? [];
  const k = tracos.findIndex((t) => t.id === traco.id);
  return { ...desenhos, [s]: k >= 0 ? tracos.map((t, j) => (j === k ? traco : t)) : [...tracos, traco] };
}

/** Devolve os desenhos sem um traço do slide `s`. */
function semTraco(desenhos: Desenhos, s: number, id: string): Desenhos {
  return { ...desenhos, [s]: (desenhos[s] ?? []).filter((t) => t.id !== id) };
}

/** Devolve os desenhos sem o desenho do slide `s`. */
function semSlide(desenhos: Desenhos, s: number): Desenhos {
  const { [s]: _apagado, ...resto } = desenhos;
  return resto;
}

/** Templates answered by the server: present only when it serves a root (spec 0013). */
export interface CatalogoDeTemplates {
  raiz: boolean;
  /** False on the static render server, which never writes. */
  podeCriar: boolean;
  templates: TemplateDoCatalogo[];
}

/** Template of the catalog: the listing entry plus the themes it accepts, with swatch colors (spec 0015). */
export interface TemplateDoCatalogo extends TemplateEntry {
  themeOptions?: { id: string; nome: string; cores?: { fundo: string; titulo: string; destaque: string } }[];
}

/** Loads the template catalog of the root. Null while loading. */
export function useTemplates(): CatalogoDeTemplates | null {
  const [catalogo, setCatalogo] = useState<CatalogoDeTemplates | null>(null);
  useEffect(() => {
    fetch("/api/templates")
      .then((r) => (r.ok ? r.json() : { raiz: false, podeCriar: false, templates: [] }))
      .catch(() => ({ raiz: false, podeCriar: false, templates: [] }))
      .then(setCatalogo);
  }, []);
  return catalogo;
}

/**
 * Creates a project from a template at the root, in `tema` when given (a theme the template
 * accepts). Returns the panel address of the new project.
 */
export async function criarProjeto(template: string, pasta: string, titulo: string, tema?: string): Promise<{ id: string; painel: string }> {
  const resposta = await fetch("/api/templates/projetos", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ template, pasta, titulo, ...(tema ? { theme: tema } : {}) }),
  });
  const dados = await resposta.json().catch(() => ({})) as { id?: string; painel?: string; erro?: string };
  if (!resposta.ok || !dados.id || !dados.painel) throw new Error(dados.erro ?? "Não foi possível criar o projeto.");
  return { id: dados.id, painel: dados.painel };
}
