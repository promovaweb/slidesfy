/**
 * Ícones da interface do Slidesfy, desenhados em SVG com traço na cor do texto.
 * Grade de 24 × 24, traço de 2 px, pontas arredondadas.
 */

const desenhos: Record<string, string> = {
  avancar: "M5 12h13M13 6l6 6-6 6",
  voltar: "M19 12H6M11 6l-6 6 6 6",
  "parte-anterior": "M6 5v14M18 6l-8 6 8 6V6Z",
  "proxima-parte": "M18 5v14M6 6l8 6-8 6V6Z",
  "tela-cheia": "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  janela: "M3 5h18v12H3zM8 21h8M12 17v4",
  iniciar: "M7 5v14l12-7L7 5Z",
  pausar: "M8 5v14M16 5v14",
  zerar: "M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5",
  relogio: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  fala: "M4 5h16v11H9l-5 4V5Z",
  seguinte: "M4 6h11v12H4zM18 9v6M21 8v8",
  "no-ar": "M3 6h18v12H3zM10 9.5v5l4.5-2.5L10 9.5Z",
  linha: "M3 12h18M6 8v8M12 8v8M18 8v8",
  sincronizado: "M20 6 9 17l-5-5",
  desconectado: "M12 8v5M12 16.5v.5M10.3 3.9 2.6 17.4A2 2 0 0 0 4.3 20.4h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z",
  biblioteca: "M4 4h6v16H4zM14 4h6v16h-6z",
  apresentar: "M3 4h18v12H3zM12 16v4M8 20h8M10 8v5l4-2.5L10 8Z",
  slides: "M4 6h16v12H4zM8 10h8M8 14h5",
  aviso: "M12 8v5M12 16.5v.5M10.3 3.9 2.6 17.4A2 2 0 0 0 4.3 20.4h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z",
};

/** Ícone decorativo. Quando o ícone é o único conteúdo de um botão, o botão leva `aria-label`. */
export function Icone({ nome, tamanho = 20 }: { nome: keyof typeof desenhos | string; tamanho?: number }) {
  return (
    <svg className="icone" width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={desenhos[nome] ?? ""} />
    </svg>
  );
}
