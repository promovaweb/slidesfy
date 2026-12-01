/**
 * Leitura da pasta de slides: o `slidesfy.toml` da coleção e os arquivos Markdown de cada apresentação.
 * Tudo é lido do disco a cada pedido, para a edição do Markdown aparecer ao recarregar a página.
 *
 * Formato do Markdown: blocos de frontmatter YAML entre linhas `---`. O primeiro bloco com a chave
 * `apresentacao` é o cabeçalho. Cada bloco seguinte é um slide, e o texto abaixo dele é o corpo do slide.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import { legacyThemeIds, temas } from "./themes/definicoes.ts";
import { LAYOUT_LOUSA } from "./lousa.ts";

/** Resolves a theme id, translating the ids of version 0.1.0. */
export const resolveThemeId = (id: string) => legacyThemeIds[id] ?? id;
import type { Apresentacao, Colecao, Marca, Slide } from "./types.ts";

/** Opções aceitas no `slidesfy.toml`. Todas são opcionais. */
export interface Configuracao {
  titulo?: string;
  descricao?: string;
  acento?: string;
  /** Tema padrão dos slides da coleção. */
  tema?: string;
  duracao_minutos?: number;
  /** Área da câmera: `direita` (padrão), `esquerda` ou `false`. O valor `true` vale como `direita`. */
  camera?: boolean | string;
  /** Etiqueta de cada layout, mostrada acima do título. */
  rotulos?: Record<string, string>;
  /** Parte de cada layout nas apresentações que não declaram partes nos slides. */
  partes_por_layout?: Record<string, string>;
  /** Brand of the project: logos in assets/brand and the colors applied to every theme. */
  marca?: { nome?: string; logo?: string; logo_escuro?: string; cores?: Record<string, string> };
}

/** Brand of a project, ready for the web app: file addresses and colors by role. */
export function marcaDoProjeto(config: Configuracao): Marca {
  const m = config.marca ?? {};
  const endereco = (f?: string) => (f ? (/^(https?:)?\/\//.test(f) ? f : `/projeto/${f.split("/").map(encodeURIComponent).join("/")}`) : "");
  const cores: Record<string, string> = {};
  for (const [papel, valor] of Object.entries(m.cores ?? {})) if (/^#[0-9a-f]{3,8}$/i.test(String(valor))) cores[papel] = String(valor);
  return { nome: m.nome ?? "", logo: endereco(m.logo), logoEscuro: endereco(m.logo_escuro ?? m.logo), cores };
}

/** Tema usado quando nem o slide, nem a apresentação, nem a coleção informam um. */
export const temaPadrao = "default";

/** Lê o `slidesfy.toml` da pasta. Sem o arquivo, devolve uma configuração vazia. */
export function lerConfiguracao(pasta: string): Configuracao {
  const arquivo = join(pasta, "slidesfy.toml");
  if (!existsSync(arquivo)) return {};
  return Bun.TOML.parse(readFileSync(arquivo, "utf8")) as Configuracao;
}

/** Arquivos Markdown de slides de uma pasta, em ordem alfabética. Ignora README e arquivos iniciados por ponto. */
export function arquivosDeSlides(pasta: string): string[] {
  return readdirSync(pasta)
    .filter((nome) => nome.endsWith(".md") && !nome.startsWith(".") && !/^readme\.md$/i.test(nome))
    .sort()
    .map((nome) => join(pasta, nome));
}

/** Lista as apresentações: a própria pasta, se tiver slides, e as subpastas que tiverem. */
export function listarPastas(pasta: string): { id: string; caminho: string }[] {
  const temSlides = (dir: string) => arquivosDeSlides(dir).some((arquivo) => /^---\s*$/m.test(readFileSync(arquivo, "utf8").slice(0, 8)));
  const achadas: { id: string; caminho: string }[] = [];
  if (temSlides(pasta)) achadas.push({ id: basename(pasta), caminho: pasta });
  for (const nome of readdirSync(pasta).sort()) {
    const sub = join(pasta, nome);
    if (nome.startsWith(".") || nome === "node_modules" || !statSync(sub).isDirectory()) continue;
    if (temSlides(sub)) achadas.push({ id: nome, caminho: sub });
  }
  return achadas;
}

/** Separa o texto em blocos de frontmatter e corpo. Uma linha só com `---` abre e fecha cada frontmatter. */
export function separarBlocos(texto: string): { campos: Record<string, unknown>; corpo: string }[] {
  const pedacos = texto.replace(/\r\n/g, "\n").split(/^---[ \t]*$/m);
  const blocos: { campos: Record<string, unknown>; corpo: string }[] = [];
  for (let i = 1; i < pedacos.length; i += 2) {
    let campos: Record<string, unknown> = {};
    try {
      const lido = Bun.YAML.parse(pedacos[i] ?? "");
      if (lido && typeof lido === "object" && !Array.isArray(lido)) campos = lido as Record<string, unknown>;
    } catch (erro) {
      campos = { layout: "erro", erro: `Frontmatter inválido: ${(erro as Error).message}` };
    }
    blocos.push({ campos, corpo: (pedacos[i + 1] ?? "").trim() });
  }
  return blocos;
}

const texto = (valor: unknown) => (valor === undefined || valor === null ? "" : String(valor));

/** Monta a apresentação a partir do texto dos arquivos: cabeçalho, tema, partes, etiquetas, passos e avisos de cada slide. */
export function montarApresentacao(id: string, conteudo: string, config: Configuracao): Apresentacao {
  const blocos = separarBlocos(conteudo);
  const cabecalho = blocos.find((b) => "apresentacao" in b.campos)?.campos ?? {};
  const temaDaApresentacao = resolveThemeId(texto(cabecalho["tema"]) || config.tema || temaPadrao);
  const partes: string[] = [];
  let parteAtual = -1;
  const crus = blocos.filter((b) => !("apresentacao" in b.campos));
  const declaraPartes = crus.some((b) => b.campos["parte"]);
  const slides: Slide[] = crus.map((bloco) => {
    const { tema: temaDoSlide, layout: layoutDoSlide, fala, parte, rotulo, ...campos } = bloco.campos;
    const tema = resolveThemeId(texto(temaDoSlide)) || temaDaApresentacao;
    const layout = texto(layoutDoSlide);
    const definicao = temas[tema];
    const layoutDef = definicao?.layouts.find((l) => l.nome === layout);
    const avisos: string[] = [];
    // The whiteboard layout belongs to no theme: it works in all of them.
    if (layout === LAYOUT_LOUSA) {
      if (!campos["lousa"]) avisos.push("Falta o campo lousa");
    } else if (!definicao) avisos.push(`Tema desconhecido: ${tema}`);
    else if (!layoutDef) avisos.push(`O tema ${tema} não tem o layout ${layout || "(vazio)"}`);
    for (const campo of layoutDef?.campos ?? []) {
      if (campo.obrigatorio && (campos[campo.nome] === undefined || campos[campo.nome] === "")) avisos.push(`Falta o campo ${campo.nome}`);
    }
    if (bloco.campos["erro"]) avisos.push(texto(bloco.campos["erro"]));

    let indiceDaParte = -1;
    if (declaraPartes) {
      if (parte) parteAtual = partes.push(texto(parte)) - 1;
      indiceDaParte = parteAtual;
    } else {
      const nome = config.partes_por_layout?.[layout];
      if (nome && !partes.includes(nome)) partes.push(nome);
      indiceDaParte = nome ? partes.indexOf(nome) : -1;
    }
    const campoDePassos = layoutDef?.campos.find((c) => c.passos);
    const itens = campoDePassos ? campos[campoDePassos.nome] : undefined;
    return {
      tema,
      layout,
      campos,
      corpo: bloco.corpo,
      fala: texto(fala),
      parte: indiceDaParte,
      rotulo: texto(rotulo) || config.rotulos?.[layout] || layoutDef?.rotulo || "",
      passos: Array.isArray(itens) ? itens.length : 0,
      avisos,
    };
  });
  const pedido = cabecalho["camera"] ?? config.camera ?? true;
  const camera = pedido === false || pedido === "false" ? "" : pedido === "esquerda" ? "esquerda" : "direita";
  return { id, camera, marca: marcaDoProjeto(config), etiqueta: texto(cabecalho["etiqueta"]), titulo: texto(cabecalho["apresentacao"]) || id, partes, slides };
}

/** Junta o texto de todos os arquivos Markdown de slides de uma pasta. */
const lerPasta = (caminho: string) => arquivosDeSlides(caminho).map((arquivo) => readFileSync(arquivo, "utf8")).join("\n");

/** Carrega uma apresentação da pasta pelo identificador. Devolve `null` quando ela não existe. */
export function carregarApresentacao(pasta: string, id: string): Apresentacao | null {
  const achada = listarPastas(pasta).find((p) => p.id === id);
  if (!achada) return null;
  const apresentacao = montarApresentacao(id, lerPasta(achada.caminho), lerConfiguracao(pasta));
  // Whiteboards carry the file version, so thumbnails and print reload the image after each save.
  for (const slide of apresentacao.slides) {
    if (slide.layout !== LAYOUT_LOUSA) continue;
    const arquivo = join(achada.caminho, String(slide.campos["lousa"] ?? ""));
    slide.campos["versao"] = existsSync(arquivo) ? Math.round(statSync(arquivo).mtimeMs) : 0;
  }
  return apresentacao;
}

/** Devolve o caminho da pasta de uma apresentação, para servir os arquivos de mídia dela. */
export function pastaDaApresentacao(pasta: string, id: string): string | null {
  return listarPastas(pasta).find((p) => p.id === id)?.caminho ?? null;
}

/** Carrega a coleção da pasta, com o resumo de cada apresentação. */
export function carregarColecao(pasta: string): Colecao {
  const config = lerConfiguracao(pasta);
  return {
    titulo: config.titulo ?? basename(pasta),
    descricao: config.descricao ?? "",
    acento: config.acento ?? "#15626A",
    tema: resolveThemeId(config.tema ?? temaPadrao),
    duracaoMinutos: config.duracao_minutos ?? 0,
    marca: marcaDoProjeto(config),
    apresentacoes: listarPastas(pasta).map((p) => {
      const a = montarApresentacao(p.id, lerPasta(p.caminho), config);
      return {
        id: a.id,
        etiqueta: a.etiqueta,
        titulo: a.titulo,
        slides: a.slides.length,
        partes: a.partes.length,
        temas: [...new Set(a.slides.map((s) => s.tema))],
        avisos: a.slides.reduce((n, s) => n + s.avisos.length, 0),
      };
    }),
  };
}
