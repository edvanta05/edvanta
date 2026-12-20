/** Íconos de trazo de la página principal (los mismos del diseño aprobado). */
const TRAZOS = {
  down: <path d="m6 9 6 6 6-6" />,
  search: <><circle cx="10.6" cy="10.6" r="7.4" /><path d="m16 16 5 5" /></>,
  cap: <path d="M1 9 12 4l11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v6" />,
  verify: <path d="M12 2C9 4 6 5 4 5v7q0 6 8 10 8-4 8-10V5c-2 0-5-1-8-3ZM8.5 11.8l2.5 2.5 4.8-5" />,
  play: <><circle cx="12" cy="12" r="10" /><path fill="currentColor" stroke="none" d="M9.5 7.8v8.4l7-4.2Z" /></>,
  book: <path d="M12 6Q7 3 1.8 4.8V19q5-2 10.2 1 5.2-3 10.2-1V4.8Q17 3 12 6V20" />,
  laptop: <><rect x="3.5" y="4" width="17" height="13" rx="2" /><path d="m3.5 17-2 2a1 1 0 0 0 1 1h19a1 1 0 0 0 1-1l-2-2M10.4 8v5l4.1-2.5Z" /></>,
  cases: <><rect x="8" y="2" width="8" height="4" rx="1.5" /><path d="M8 4H6q-2 0-2 2v14q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-2M8 14h2l1.6-4 1.8 7 1.2-3H16" /></>,
  medal: <><circle cx="12" cy="9.5" r="7.5" /><path d="m9 9.5 2 2 4-4M7.6 15.7 6 22l6-2 6 2-1.6-6.3" /></>,
  clock: <><circle cx="12" cy="12" r="9.5" /><path d="M12 6.8V12l3.5 2" /></>,
  menu: <path d="M3 5h18M3 12h18M3 19h18" />,
  close: <path d="M5 5l14 14M19 5 5 19" />,
  plus: <path d="M4 12h16M12 4v16" />,
  cart: <><circle cx="9.5" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.5 12a2 2 0 0 0 2 1.6h8a2 2 0 0 0 2-1.5L21.6 7H6" /></>,
  mail: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="m3 6.5 9 6.5 9-6.5" /></>,
  chat: <path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8 19z" />,
};

export default function Icono({ nombre, className = '' }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={`ini-ico ${className}`.trim()}>
      {TRAZOS[nombre]}
    </svg>
  );
}
