/**
 * Página inicial: as apresentações encontradas na pasta em que o Slidesfy rodou e, quando a
 * pasta é uma raiz, a faixa de templates (os de `_templates/` e os nativos), cada um com a ação
 * de criar um projeto a partir dele na tela própria `/_novo`.
 */
import { useEffect } from "react";
import type { Colecao } from "../../slides/types.ts";
import type { TemplateEntry } from "../../slides/templates.ts";
import type { CatalogoDeTemplates } from "./dados.ts";
import { Icone } from "./Icone.tsx";

/** Address of the screen that creates a project from a template. */
export const enderecoDeNovoProjeto = (template: string) => `/_novo?template=${encodeURIComponent(template)}`;

/** Origin label of a template, as people read it in the catalog. */
export const origemDoTemplate = (t: TemplateEntry) => (t.origin === "root" ? "Desta raiz" : "Nativo");

/** One template card: origin, theme, ratio, slides, how many themes it accepts and the create action. */
function CartaoDeTemplate({ t, ordem, podeCriar }: { t: TemplateEntry; ordem: number; podeCriar: boolean }) {
  return (
    <li style={{ animationDelay: `${Math.min(ordem, 16) * 40}ms` }} className={t.shadowed ? "sombreado" : undefined} data-template={t.id} data-origem={t.origin}>
      <b><span className={`bib-origem origem-${t.origin}`}>{origemDoTemplate(t)}</span>{t.id}</b>
      <strong>{t.title}</strong>
      <small>
        tema {t.theme}, {t.ratio}, {t.slides === 1 ? "1 slide" : `${t.slides} slides`}
        {(t.themes?.length ?? 0) > 1 && <>, serve em {t.themes.length} temas</>}
        {t.shadowed && <em className="bib-nota">Substituído pelo template de mesmo nome desta raiz</em>}
        {t.error && <em><Icone nome="aviso" tamanho={14} />slidesfy.json inválido</em>}
      </small>
      {podeCriar && !t.shadowed && !t.error && (
        <div className="bib-acoes">
          <a className="botao cheio" href={enderecoDeNovoProjeto(t.id)} aria-label={`Criar projeto a partir do template ${t.id}`}>
            <Icone nome="mais" tamanho={18} />Criar projeto
          </a>
        </div>
      )}
    </li>
  );
}

export function Biblioteca({ colecao, catalogo }: { colecao: Colecao; catalogo?: CatalogoDeTemplates | null }) {
  useEffect(() => { document.title = "Slidesfy"; }, [colecao.titulo]);
  const templates = catalogo?.raiz ? catalogo.templates : [];
  return (
    <main className="biblioteca">
      <header className="bib-topo">
        {colecao.marca?.logoEscuro && <img alt={colecao.marca.nome} src={colecao.marca.logoEscuro} />}
        <p>Slidesfy</p>
        <h1>{colecao.titulo}</h1>
        {colecao.descricao && <span>{colecao.descricao}</span>}
      </header>
      {templates.length > 0 && (
        <h2 className="bib-faixa" id="bib-projetos">Projetos <span className="num">{colecao.apresentacoes.length}</span></h2>
      )}
      {colecao.apresentacoes.length === 0 && templates.length > 0 && (
        <p className="bib-vazio">Nenhum projeto nesta raiz ainda. Escolha um template abaixo para criar o primeiro.</p>
      )}
      <ol className="bib-lista" aria-labelledby={templates.length > 0 ? "bib-projetos" : undefined}>
        {colecao.apresentacoes.map((a, ordem) => (
          <li key={a.id} style={{ animationDelay: `${Math.min(ordem, 16) * 40}ms` }}>
            <b>{a.etiqueta || String(ordem + 1).padStart(2, "0")}</b>
            <strong>{a.titulo}</strong>
            <small>
              {a.slides} slides{a.partes > 0 ? `, ${a.partes} partes` : ""}, tema {a.temas.join(" e ") || colecao.tema}
              {a.avisos > 0 && <em><Icone nome="aviso" tamanho={14} />{a.avisos === 1 ? "1 aviso de estrutura" : `${a.avisos} avisos de estrutura`}</em>}
            </small>
            <div className="bib-acoes">
              <a className="botao cheio" href={`/${encodeURIComponent(a.id)}/painel`}><Icone nome="apresentar" tamanho={18} />Apresentar</a>
              <a className="botao" href={`/${encodeURIComponent(a.id)}`}><Icone nome="slides" tamanho={18} />Ver slides</a>
            </div>
          </li>
        ))}
      </ol>
      {templates.length > 0 && (
        <section className="bib-templates" aria-labelledby="bib-templates-titulo">
          <div className="bib-faixa-cabeca">
            <h2 className="bib-faixa" id="bib-templates-titulo">Templates <span className="num">{templates.length}</span></h2>
            <p>Os de <code>_templates/</code> desta raiz vêm primeiro; os nativos acompanham o Slidesfy. Criar um projeto copia o template para uma pasta nova da raiz.</p>
          </div>
          <ol className="bib-lista bib-lista-templates">
            {templates.map((t, ordem) => <CartaoDeTemplate key={`${t.origin}-${t.id}`} t={t} ordem={ordem} podeCriar={catalogo?.podeCriar ?? false} />)}
          </ol>
        </section>
      )}
    </main>
  );
}
