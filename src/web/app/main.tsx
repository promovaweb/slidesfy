/**
 * Entrada da interface. O caminho do endereço escolhe a tela. Um projeto com uma
 * apresentação só usa os endereços curtos: `/` para a janela do público, `/painel` e
 * `/imprimir`. Com várias apresentações, `/` é a biblioteca e cada uma fica em `/<id>`.
 * Numa raiz (pasta sem slidesfy.json próprio), `/` é sempre a biblioteca, com a faixa de
 * templates, e `/_novo?template=<id>` cria um projeto a partir de um deles.
 */
import { createRoot } from "react-dom/client";
import { Biblioteca } from "./Biblioteca.tsx";
import { useColecao, useTemplates } from "./dados.ts";
import { NovoProjeto } from "./NovoProjeto.tsx";
import { Imprimir } from "./Imprimir.tsx";
import { Painel } from "./Painel.tsx";
import { Publico } from "./Publico.tsx";

function App() {
  const colecao = useColecao();
  const catalogo = useTemplates();
  if (!colecao || !catalogo) return <p className="aviso">Carregando o Slidesfy.</p>;
  const caminho = location.pathname.replace(/\/+$/, "") || "/";
  const exportacao = caminho.match(/^\/api\/apresentacoes\/([^/]+)\/imprimir$/);
  if (exportacao) return <Imprimir id={decodeURIComponent(exportacao[1]!)} exportacao />;
  if (caminho === "/_novo") return <NovoProjeto colecao={colecao} catalogo={catalogo} />;
  // A root always opens the library, even with one project, so the templates stay in reach.
  const unica = !catalogo.raiz && colecao.apresentacoes.length === 1 ? colecao.apresentacoes[0]!.id : null;
  let id: string | null = null;
  let tela = "";
  const curta = caminho.match(/^\/(painel|imprimir)?$/);
  if (unica && curta) {
    id = unica;
    tela = curta[1] ?? "";
  } else {
    const rota = caminho.match(/^\/([^/]+)(?:\/(painel|imprimir))?$/);
    if (rota) {
      id = decodeURIComponent(rota[1]!);
      tela = rota[2] ?? "";
    }
  }
  if (!id) return <Biblioteca colecao={colecao} catalogo={catalogo} />;
  // Prefixo dos endereços desta apresentação: vazio no projeto de uma apresentação só.
  const base = unica === id ? "" : `/${encodeURIComponent(id)}`;
  if (tela === "painel") return <Painel id={id} colecao={colecao} base={base} />;
  if (tela === "imprimir") return <Imprimir id={id} />;
  return <Publico id={id} base={base} />;
}

createRoot(document.getElementById("raiz")!).render(<App />);
