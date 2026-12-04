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
  mao: "M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3.5 14a1.5 1.5 0 0 1 2.5-1.6L8 15",
  caneta: "M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4ZM14 6l3 3",
  marcador: "M9 14l-4 4v2h6l2-2M9 14l6-10 5 3-6 10M9 14l5 3",
  seta: "M5 19 19 5M10 5h9v9",
  circulo: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  retangulo: "M4 6h16v12H4z",
  check: "M4 12.5 9.5 18 20 6",
  xis: "M6 6l12 12M18 6 6 18",
  laser: "M12 12h.01M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
  lupa: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4M11 8v6M8 11h6",
  borracha: "M8 20h12M5.5 13.5 13 6a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8L12 19H8.5l-3-3a1.8 1.8 0 0 1 0-2.5ZM9 10l6 6",
  mais: "M12 5v14M5 12h14",
  texto: "M5 6V4h14v2M12 4v16M9 20h6",
  limpar: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  "proporcao-16-9": "M2.5 7h19v10h-19z",
  "proporcao-6-5": "M6 6.5h12v10H6z",
};

/** Ícone decorativo. Quando o ícone é o único conteúdo de um botão, o botão leva `aria-label`. */
export function Icone({ nome, tamanho = 20 }: { nome: keyof typeof desenhos | string; tamanho?: number }) {
  return (
    <svg className="icone" width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={desenhos[nome] ?? ""} />
    </svg>
  );
}
