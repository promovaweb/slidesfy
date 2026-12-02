/** Presents the export formats, request status and downloads in the presenter toolbar. */
import { useEffect, useId, useRef, useState } from "react";
import { Icone } from "./Icone.tsx";

type Format = "png" | "pdf";
type FileLink = { nome: string; url: string };
type Result = { arquivos: FileLink[] } | { erro: string };
type State = { status: "idle" } | { status: "loading"; format: Format }
  | { status: "ready"; files: FileLink[] } | { status: "error"; message: string };

/** Lets the presenter export the current project while keeping the slides on screen. */
export function Exportar({ id }: { id: string }) {
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>({ status: "idle" });
  const loading = state.status === "loading";

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  async function run(format: Format) {
    if (loading) return;
    setState({ status: "loading", format });
    const fallback = "Não foi possível exportar os slides.";
    try {
      const response = await fetch(`/api/apresentacoes/${encodeURIComponent(id)}/exportar`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ formato: format }),
      });
      const result = await response.json() as Result;
      if (!response.ok || !("arquivos" in result)) {
        setState({ status: "error", message: "erro" in result ? result.erro : fallback });
        return;
      }
      setState({ status: "ready", files: result.arquivos });
    } catch {
      setState({ status: "error", message: fallback });
    }
  }

  return (
    <div className="exportar" ref={root}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        }
      }}>
      <button className="botao" type="button" ref={trigger} aria-expanded={open} aria-controls={panelId}
        onClick={() => setOpen(!open)}>
        <Icone nome="slides" tamanho={16} />Exportar
      </button>
      <div className="exportar-opcoes" id={panelId} hidden={!open}>
        <div className="exportar-formatos">
          <button type="button" className="botao" aria-disabled={loading} onClick={() => void run("png")}>Slides em PNG</button>
          <button type="button" className="botao" aria-disabled={loading} onClick={() => void run("pdf")}>PDF único</button>
        </div>
        <div role="status" className="exportar-status">
          {state.status === "loading" && <p>{state.format === "png" ? "Gerando os slides em PNG…" : "Gerando o PDF…"}</p>}
          {state.status === "ready" && <p>{state.files.length === 1 ? "1 arquivo pronto" : `${state.files.length} arquivos prontos`}</p>}
        </div>
        {state.status === "error" && <p className="exportar-erro" role="alert">{state.message}</p>}
        {state.status === "ready" && (
          <ul className="exportar-arquivos" aria-label="Arquivos para baixar">
            {state.files.map((file) => <li key={file.url}><a href={file.url} download={file.nome}>{file.nome}</a></li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
