/**
 * Mode « Algorithmes » : la bibliothèque de formules, par jeu et par famille.
 */
import { applyAlg, solvedState } from '../core/cube';
import { maskFor } from '../core/masks';
import { parseAlg } from '../core/notation';
import {
  ALGORITHMS,
  casesOf,
  findCase,
  groupsOf,
  previewState,
  SET_IDS,
  setupMoves,
  type AlgCase,
  type SetId,
} from '../data/algorithms';
import { dict, format, lookup } from '../i18n';
import { diagramSvg } from '../render/diagram';
import { h } from './dom';
import type { Player } from './player';

export interface LibraryContext {
  player: Player;
  go(hash: string): void;
  /** Met à jour l'adresse sans recharger la page (sélection d'un cas). */
  remember(hash: string): void;
}

export const libraryHash = (set: SetId, caseId?: string) =>
  `#/algorithms/${set}${caseId ? `/${caseId}` : ''}`;

/** Recherche et filtre du jeu affiché ; remis à zéro quand on change de jeu. */
const filter = { set: '' as SetId | '', query: '', twoLook: false };

/** Dernier cas regardé dans chaque jeu. */
const lastCase = new Map<SetId, string>();

export const caseName = (c: AlgCase) => c.label ?? lookup(dict().cases, c.id);

function loadCase(ctx: LibraryContext, c: AlgCase): void {
  ctx.player.load({
    title: `${caseName(c)} — ${lookup(dict().groups, c.group)}`,
    start: applyAlg(solvedState(), setupMoves(c)),
    moves: parseAlg(c.alg),
    mask: maskFor(c.mask),
  });
}

function matches(c: AlgCase): boolean {
  if (filter.twoLook && !c.twoLook) return false;
  const query = filter.query.trim().toLowerCase();
  if (!query) return true;
  const haystack = [caseName(c), lookup(dict().groups, c.group), c.alg.replace(/[()]/g, '')]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
}

export function renderLibrary(ctx: LibraryContext, set: SetId, caseId?: string): HTMLElement {
  const text = dict().library;
  const all = casesOf(set);
  const hasTwoLook = all.some((c) => c.twoLook);
  if (filter.set !== set) Object.assign(filter, { set, query: '', twoLook: false });

  let selected = findCase(caseId ?? lastCase.get(set) ?? '') ?? all[0];
  if (selected.set !== set) selected = all[0];
  lastCase.set(set, selected.id);
  loadCase(ctx, selected);

  const results = h('div', { class: 'cases' });
  const count = h('p', { class: 'library__count', 'aria-live': 'polite' });

  const card = (c: AlgCase) =>
    h(
      'button',
      {
        class: 'case',
        type: 'button',
        'data-id': c.id,
        'aria-pressed': String(c.id === selected.id),
        onClick: () => {
          selected = c;
          lastCase.set(set, c.id);
          results
            .querySelectorAll('.case')
            .forEach((el) =>
              el.setAttribute('aria-pressed', String(el.getAttribute('data-id') === c.id)),
            );
          ctx.remember(libraryHash(set, c.id));
          loadCase(ctx, c);
          void ctx.player.play();
        },
      },
      h('span', {
        class: 'case__diagram',
        html: diagramSvg(previewState(c), maskFor(c.mask), c.diagram),
      }),
      h('strong', { class: 'case__name' }, caseName(c)),
      h('span', { class: 'formula' }, c.alg),
      h('span', { class: 'case__meta' }, format(text.moves, { n: parseAlg(c.alg).length })),
    );

  const update = () => {
    const visible = all.filter(matches);
    count.textContent = format(text.count, { n: visible.length });
    const sections = groupsOf(set)
      .map((group) => ({ group, cases: visible.filter((c) => c.group === group) }))
      .filter((section) => section.cases.length)
      .map((section) =>
        h(
          'section',
          { class: 'cases__group' },
          h(
            'h2',
            {},
            lookup(dict().groups, section.group),
            h('span', { class: 'cases__n' }, section.cases.length),
          ),
          h('div', { class: 'cases__grid' }, ...section.cases.map(card)),
        ),
      );
    results.replaceChildren(
      ...(sections.length ? sections : [h('p', { class: 'cases__none' }, text.none)]),
    );
  };

  const tabs = h(
    'nav',
    { class: 'sets', 'aria-label': text.setsLabel },
    ...SET_IDS.map((id) =>
      h(
        'a',
        { class: 'sets__tab', href: libraryHash(id), 'aria-current': id === set ? 'page' : null },
        h('strong', {}, text.sets[id].title),
        h('span', {}, casesOf(id).length),
      ),
    ),
  );

  const search = h('input', {
    class: 'library__search',
    type: 'search',
    placeholder: text.search,
    'aria-label': text.search,
    value: filter.query,
    onInput: () => {
      filter.query = search.value;
      update();
    },
  });

  const twoLook = hasTwoLook
    ? h(
        'button',
        {
          class: 'toggle',
          type: 'button',
          title: text.twoLookHint,
          'aria-pressed': String(filter.twoLook),
          onClick: () => {
            filter.twoLook = !filter.twoLook;
            twoLook!.setAttribute('aria-pressed', String(filter.twoLook));
            update();
          },
        },
        text.twoLook,
      )
    : null;

  update();
  // Arrivée par un lien direct vers un cas : on l'amène à l'écran.
  if (caseId) {
    requestAnimationFrame(() =>
      results.querySelector('.case[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest' }),
    );
  }

  return h(
    'div',
    { class: 'library' },
    h(
      'header',
      { class: 'library__head' },
      h('h1', {}, text.title),
      h('p', { class: 'library__lead' }, format(text.lead, { n: ALGORITHMS.length })),
    ),
    tabs,
    h('p', { class: 'library__desc' }, text.sets[set].desc),
    h('div', { class: 'library__tools' }, search, twoLook, count),
    results,
    set === 'f2l' || set === 'oll' || set === 'beginner'
      ? h('p', { class: 'library__note' }, text.grayNote)
      : null,
  );
}
