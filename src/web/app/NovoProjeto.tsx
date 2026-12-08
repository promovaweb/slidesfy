/**
 * Screen that creates a project from a template, at `/_novo?template=<id>` (spec 0013). A page of
 * its own, not a modal: the template summary, the folder name and the title. The server copies
 * the template like `slidesfy init <pasta> --template <id>` and the browser opens the new
 * project's presenter panel. When the template accepts more than one theme (its theme family,
 * spec 0015), a radio group picks the theme, each option with its name and a swatch of its
 * background, title and highlight colors; the template theme comes checked.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Colecao } from "../../slides/types.ts";
import { criarProjeto, type CatalogoDeTemplates } from "./dados.ts";
import { origemDoTemplate } from "./Biblioteca.tsx";
import { Icone } from "./Icone.tsx";

/** Same rule as the server: one folder under the root, never hidden or reserved. */
export function problemaNoNome(nome: string): string {
  if (!nome) return "Informe o nome da pasta.";
  if (/[\\/]/.test(nome) || nome.includes("..")) return "O nome não pode ter /, \\ nem ..";
  if (nome.startsWith("_") || nome.startsWith(".")) return "O nome não pode começar com _ nem com ponto.";
  return "";
}

/** Folder name suggested from a title: lowercase, no accents, words joined by hyphens. */
export const sugerirPasta = (titulo: string) => titulo.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

export function NovoProjeto({ colecao, catalogo }: { colecao: Colecao; catalogo: CatalogoDeTemplates }) {
  const id = new URLSearchParams(location.search).get("template") ?? "";
  const template = catalogo.templates.find((t) => t.id === id && !t.shadowed);
  const [titulo, setTitulo] = useState("");
  const [pasta, setPasta] = useState("");
  const [pastaEditada, setPastaEditada] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const opcoesDeTema = template?.themeOptions ?? [];
  const [tema, setTema] = useState(template?.theme ?? "");
  const primeiro = useRef<HTMLInputElement>(null);
  useEffect(() => { document.title = "Novo projeto · Slidesfy"; primeiro.current?.focus(); }, []);

  const existentes = new Set(colecao.apresentacoes.map((a) => a.id));
  const nome = pasta.trim();
  const problema = problemaNoNome(nome) || (existentes.has(nome) ? "Já existe um projeto com esse nome nesta raiz." : "");

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    if (!template || enviando) return;
    if (problema) { setErro(problema); return; }
    setEnviando(true);
    setErro("");
    try {
      const criado = await criarProjeto(template.id, nome, titulo.trim(), opcoesDeTema.length > 1 && tema !== template.theme ? tema : undefined);
      location.assign(criado.painel);
    } catch (falha) {
      setErro((falha as Error).message);
      setEnviando(false);
    }
  };

  return (
    <main className="biblioteca novo-projeto">
      <header className="bib-topo">
        <p>Slidesfy · {colecao.titulo}</p>
        <h1>Novo projeto</h1>
        <span>O template é copiado para uma pasta nova desta raiz, com o título que você escolher e as pastas padrão.</span>
      </header>
      <div className="novo-corpo">
        <a className="botao novo-voltar" href="/"><Icone nome="voltar" tamanho={18} />Voltar à biblioteca</a>
        {!catalogo.podeCriar || !template ? (
          <p className="bib-vazio" role="alert">
            {!catalogo.podeCriar ? "Este servidor não cria projetos: rode slidesfy serve na raiz." : `Template não encontrado: ${id || "nenhum foi escolhido"}.`}
          </p>
        ) : (
          <form className="novo-form" onSubmit={enviar} noValidate>
            <section className="novo-template" aria-label="Template escolhido">
              <b><span className={`bib-origem origem-${template.origin}`}>{origemDoTemplate(template)}</span>{template.id}</b>
              <strong>{template.title}</strong>
              <small>tema {template.theme}, {template.ratio}, {template.slides === 1 ? "1 slide" : `${template.slides} slides`}</small>
            </section>
            <label className="novo-campo">
              <span>Título</span>
              <input
                ref={primeiro}
                name="titulo"
                value={titulo}
                placeholder={template.title}
                onChange={(e) => {
                  setTitulo(e.target.value);
                  if (!pastaEditada) setPasta(sugerirPasta(e.target.value));
                }}
              />
            </label>
            <label className="novo-campo">
              <span>Nome da pasta</span>
              <input
                name="pasta"
                value={pasta}
                required
                aria-invalid={!!nome && !!problema}
                aria-describedby="novo-pasta-ajuda"
                spellCheck={false}
                autoCapitalize="off"
                onChange={(e) => { setPasta(e.target.value); setPastaEditada(true); }}
              />
              <small id="novo-pasta-ajuda">{nome && problema ? problema : `Cria ${nome || "<pasta>"}/ na raiz, com slidesfy.json, assets/, roteiro/, gravacao/ e export/.`}</small>
            </label>
            {opcoesDeTema.length > 1 && (
              <fieldset className="novo-temas">
                <legend>Tema</legend>
                <small>Este template serve em qualquer tema da família {template.theme}. Só o campo tema do projeto muda.</small>
                <div className="novo-temas-opcoes">
                  {opcoesDeTema.map((opcao) => (
                    <label key={opcao.id} className="novo-tema" data-tema={opcao.id}>
                      <input type="radio" name="tema" value={opcao.id} checked={tema === opcao.id} onChange={() => setTema(opcao.id)} />
                      <span className="novo-tema-amostra" aria-hidden="true">
                        {opcao.cores && (
                          <>
                            <i style={{ background: opcao.cores.fundo }} />
                            <i style={{ background: opcao.cores.titulo }} />
                            <i style={{ background: opcao.cores.destaque }} />
                          </>
                        )}
                      </span>
                      <span className="novo-tema-nome">{opcao.nome}<code>{opcao.id}</code></span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {erro && <p className="novo-erro" role="alert"><Icone nome="aviso" tamanho={16} />{erro}</p>}
            <div className="bib-acoes">
              <button type="submit" className="botao cheio" disabled={enviando}><Icone nome="mais" tamanho={18} />{enviando ? "Criando…" : "Criar e abrir o painel"}</button>
              <a className="botao" href="/">Cancelar</a>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
