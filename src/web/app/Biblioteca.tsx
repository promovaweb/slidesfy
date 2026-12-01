/** Página inicial: as apresentações encontradas na pasta em que o Slidesfy rodou. */
import { useEffect } from "react";
import type { Colecao } from "../../slides/types.ts";
import { Icone } from "./Icone.tsx";

export function Biblioteca({ colecao }: { colecao: Colecao }) {
  useEffect(() => { document.title = "Slidesfy"; }, [colecao.titulo]);
  return (
    <main className="biblioteca">
      <header className="bib-topo">
        {colecao.marca?.logoEscuro && <img alt={colecao.marca.nome} src={colecao.marca.logoEscuro} />}
        <p>Slidesfy</p>
        <h1>{colecao.titulo}</h1>
        {colecao.descricao && <span>{colecao.descricao}</span>}
      </header>
      <ol className="bib-lista">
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
    </main>
  );
}
