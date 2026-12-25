/** Petits outils de construction du DOM, sans framework. */

type Child = Node | string | number | null | undefined | false;
type Props = Record<string, unknown>;

/**
 * Crée un élément.
 *   - `class`, attributs HTML et `aria-*` : passés tels quels (false / null / undefined = absent)
 *   - `onClick`, `onInput`… : écouteurs d'événements
 *   - `html` : contenu SVG généré par l'application (jamais de texte venant de l'utilisateur)
 */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Props = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (value === false || value === null || value === undefined) continue;
    if (name === 'html') element.innerHTML = String(value);
    else if (name.startsWith('on') && typeof value === 'function') {
      element.addEventListener(name.slice(2).toLowerCase(), value as EventListener);
    } else element.setAttribute(name, value === true ? '' : String(value));
  }
  element.append(
    ...children
      .filter((c): c is Node | string | number => c !== null && c !== undefined && c !== false)
      .map((c) => (typeof c === 'number' ? String(c) : c)),
  );
  return element;
}

const svg = (body: string) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

/** Pictogrammes au trait, dessinés pour l'application. */
export const ICONS = {
  play: svg('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),
  pause: svg('<path d="M8 5v14M16 5v14" stroke-width="3"/>'),
  next: svg('<path d="M6 5l9 7-9 7z" fill="currentColor"/><path d="M18 5v14"/>'),
  prev: svg('<path d="M18 5l-9 7 9 7z" fill="currentColor"/><path d="M6 5v14"/>'),
  restart: svg('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/>'),
  center: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'),
  flip: svg('<path d="M7 4v16M3.5 16.5L7 20l3.5-3.5M17 20V4M13.5 7.5L17 4l3.5 3.5"/>'),
  help: svg(
    '<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.2a2.8 2.8 0 1 1 4.2 2.4c-.9.6-1.5 1.1-1.5 2.2"/><path d="M12 17.2v.1"/>',
  ),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.6"/>'),
  shuffle: svg(
    '<path d="M3 7h3.5c5 0 6 10 11 10H21M3 17h3.5c1.6 0 2.8-1 3.8-2.4M21 7h-3.5c-1.6 0-2.8 1-3.8 2.4"/><path d="M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  ),
  undo: svg('<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  eye: svg(
    '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  ),
} as const;

export const icon = (name: keyof typeof ICONS) => h('span', { class: 'icon', html: ICONS[name] });
