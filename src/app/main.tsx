/** Entrada da interface. O caminho do endereço escolhe a tela. */
import { createRoot } from "react-dom/client";
import { Biblioteca } from "./Biblioteca.tsx";
import { useColecao } from "./dados.ts";
import { Imprimir } from "./Imprimir.tsx";
import { Painel } from "./Painel.tsx";
import { Publico } from "./Publico.tsx";

function App() {
  const colecao = useColecao();
  const rota = location.pathname.match(/^\/a\/([^/]+)(?:\/(painel|imprimir))?\/?$/);
  if (!colecao) return <p className="aviso">Carregando o Slidesfy.</p>;
  if (!rota) return <Biblioteca colecao={colecao} />;
  const id = decodeURIComponent(rota[1]!);
  if (rota[2] === "painel") return <Painel id={id} colecao={colecao} />;
  if (rota[2] === "imprimir") return <Imprimir id={id} />;
  return <Publico id={id} />;
}

createRoot(document.getElementById("raiz")!).render(<App />);
