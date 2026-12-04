/** Regras de avanço e retorno, usadas pela janela do público e pelo painel. */
import type { Apresentacao, Estado } from "../../slides/types.ts";

/** Mantém o estado dentro dos limites da apresentação. */
export function limitar(a: Apresentacao, e: Estado): Estado {
  const i = Math.max(0, Math.min(a.slides.length - 1, e.i));
  return { i, p: Math.max(0, Math.min(a.slides[i]?.passos ?? 0, e.p)) };
}

/** Preserves the source slide and its revealed items when the page breaks change. */
export function remapPosition(before: Apresentacao, after: Apresentacao, state: Estado): Estado {
  const { i, p } = limitar(before, state);
  const page = before.slides[i]?.continuacao;
  if (!page) return limitar(after, state);

  const start = after.slides.findIndex((slide) => slide.continuacao?.origem === page.origem);
  if (start < 0) return limitar(after, state);
  const total = after.slides[start]?.continuacao?.total ?? 1;
  if (total === page.total) return limitar(after, { i: start + page.pagina - 1, p });

  const priorPages = before.slides.slice(i - page.pagina + 1, i);
  let revealed = priorPages.reduce((sum, slide) => sum + slide.passos, p);
  if (revealed === 0) return limitar(after, { i: start + Math.min(page.pagina, total) - 1, p: 0 });
  for (let index = start; index < start + total - 1; index++) {
    const steps = after.slides[index]!.passos;
    if (revealed < steps || (p > 0 && revealed === steps)) return { i: index, p: revealed };
    revealed -= steps;
  }
  return limitar(after, { i: start + total - 1, p: revealed });
}

/** Avança um item do slide atual ou, sem itens restantes, vai ao slide seguinte. */
export function avancar(a: Apresentacao, e: Estado): Estado {
  const passos = a.slides[e.i]?.passos ?? 0;
  if (e.p < passos) return { i: e.i, p: e.p + 1 };
  return e.i < a.slides.length - 1 ? { i: e.i + 1, p: 0 } : e;
}

/** Volta um item ou, sem itens visíveis, vai ao slide anterior com todos os itens à mostra. */
export function voltar(a: Apresentacao, e: Estado): Estado {
  if (e.p > 0) return { i: e.i, p: e.p - 1 };
  return e.i > 0 ? { i: e.i - 1, p: a.slides[e.i - 1]?.passos ?? 0 } : e;
}

/** Vai ao primeiro slide da parte seguinte. Sem parte seguinte, fica onde está. */
export function proximaParte(a: Apresentacao, e: Estado): Estado {
  const atual = a.slides[e.i]?.parte ?? -1;
  const destino = a.slides.findIndex((s, i) => i > e.i && s.parte > atual);
  return destino >= 0 ? { i: destino, p: 0 } : e;
}

/** Vai ao primeiro slide da parte atual ou, se já estiver nele, ao começo da parte anterior. */
export function parteAnterior(a: Apresentacao, e: Estado): Estado {
  const atual = a.slides[e.i]?.parte ?? -1;
  const inicio = a.slides.findIndex((s) => s.parte === atual);
  if (inicio >= 0 && inicio < e.i) return { i: inicio, p: 0 };
  const anterior = a.slides.findIndex((s) => s.parte === atual - 1);
  return anterior >= 0 ? { i: anterior, p: 0 } : { i: 0, p: 0 };
}
