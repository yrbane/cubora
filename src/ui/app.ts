/**
 * Coque de l'application : barre du haut, scène du cube, navigation par adresse,
 * choix de la langue, aide et raccourcis clavier.
 *
 * Adresses :
 *   #/learn/<chapitre>              le cours
 *   #/algorithms/<jeu>[/<cas>]      la bibliothèque
 */
import type { FamilyName } from '../core/moves';
import { SET_IDS, type SetId } from '../data/algorithms';
import { CHAPTER_IDS, findChapter, type ChapterId } from '../data/lessons';
import {
  dict,
  format,
  getLocale,
  LOCALE_CODES,
  LOCALES,
  onLocaleChange,
  setLocale,
  type LocaleCode,
} from '../i18n';
import { CubeView, NullCubeDisplay, type CubeDisplay } from '../render/CubeView';
import { FACE_COLORS } from '../render/palette';
import { h, icon } from './dom';
import { learnHash, renderLearn } from './learn';
import { libraryHash, renderLibrary } from './library';
import { Player } from './player';

type Route =
  { mode: 'learn'; chapter: ChapterId } | { mode: 'algorithms'; set: SetId; caseId?: string };

const includes = <T extends string>(list: readonly T[], value: string | undefined): value is T =>
  list.includes(value as T);

export function parseRoute(hash: string): Route {
  const [mode, first, second] = hash.replace(/^#\/?/, '').split('/');
  if (mode === 'algorithms') {
    return { mode, set: includes(SET_IDS, first) ? first : 'beginner', caseId: second };
  }
  return { mode: 'learn', chapter: includes(CHAPTER_IDS, first) ? first : 'pieces' };
}

/** Logo : un coin de cube, trois autocollants. */
const LOGO = `<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
  <rect width="32" height="32" rx="8" fill="#15161b"/>
  <rect x="5" y="5" width="10" height="10" rx="2.5" fill="${FACE_COLORS[0]}"/>
  <rect x="17" y="5" width="10" height="10" rx="2.5" fill="${FACE_COLORS[5]}"/>
  <rect x="5" y="17" width="10" height="10" rx="2.5" fill="${FACE_COLORS[4]}"/>
  <rect x="17" y="17" width="10" height="10" rx="2.5" fill="${FACE_COLORS[2]}"/>
</svg>`;

export function startApp(root: HTMLElement): void {
  // ── Scène ────────────────────────────────────────────────────────────────
  const canvasHolder = h('div', { class: 'stage__canvas', role: 'img' });
  const fallback = h('p', { class: 'stage__fallback', hidden: true });
  let view: CubeDisplay;
  try {
    view = new CubeView(canvasHolder);
  } catch {
    view = new NullCubeDisplay();
    fallback.hidden = false;
  }
  const player = new Player(view);

  let below = false;
  const centerButton = h(
    'button',
    {
      class: 'tool',
      type: 'button',
      onClick: () => {
        below = false;
        view.resetView();
        updateChrome();
      },
    },
    icon('center'),
  );
  const flipButton = h(
    'button',
    {
      class: 'tool',
      type: 'button',
      onClick: () => {
        below = !below;
        view.setBelow(below);
        updateChrome();
      },
    },
    icon('flip'),
    h('span', { class: 'tool__label' }),
  );

  const stage = h(
    'section',
    { class: 'stage' },
    canvasHolder,
    fallback,
    h('div', { class: 'stage__tools' }, flipButton, centerButton),
    player.element,
  );

  // ── Barre du haut ────────────────────────────────────────────────────────
  let lastLearn: ChapterId = 'pieces';
  let lastSet: SetId = 'beginner';

  const learnLink = h('a', { class: 'modes__link' });
  const libraryLink = h('a', { class: 'modes__link' });
  const modes = h('nav', { class: 'modes' }, learnLink, libraryLink);
  const tagline = h('span', { class: 'brand__tagline' });
  // Sélecteur natif, rendu invisible et posé sur une étiquette compacte (« FR ») :
  // on garde le comportement du système (clavier, lecteurs d'écran, mobiles).
  const languageSelect = h(
    'select',
    { onChange: () => setLocale(languageSelect.value as LocaleCode) },
    ...LOCALE_CODES.map((code) => h('option', { value: code }, LOCALES[code].meta.name)),
  );
  const languageCode = h('span', { 'aria-hidden': 'true' });
  const language = h('label', { class: 'language' }, languageCode, languageSelect);
  const helpButton = h(
    'button',
    { class: 'tool tool--bar', type: 'button', onClick: () => openHelp() },
    icon('help'),
    h('span', { class: 'tool__label' }),
  );
  const skipLink = h('a', { class: 'skip', href: '#content' });

  const topbar = h(
    'header',
    { class: 'topbar' },
    h(
      'a',
      { class: 'brand', href: '#/learn/pieces' },
      h('span', { class: 'brand__logo', html: LOGO }),
      h('span', { class: 'brand__name' }, 'Cubora'),
      tagline,
    ),
    modes,
    h('div', { class: 'topbar__end' }, language, helpButton),
  );

  const panel = h('section', { class: 'panel', id: 'content', tabindex: '-1' });
  const helpDialog = h('dialog', { class: 'help' });
  root.append(skipLink, topbar, h('main', { class: 'layout' }, stage, panel), helpDialog);

  // ── Aide ─────────────────────────────────────────────────────────────────
  function openHelp(): void {
    const text = dict().help;
    helpDialog.replaceChildren(
      h(
        'div',
        { class: 'help__head' },
        h('h2', {}, text.title),
        h(
          'button',
          {
            class: 'tool',
            type: 'button',
            'aria-label': text.close,
            title: text.close,
            onClick: () => helpDialog.close(),
          },
          icon('close'),
        ),
      ),
      h(
        'div',
        { class: 'help__body' },
        ...text.sections.map((section) =>
          h('section', {}, h('h3', {}, section.title), h('p', {}, section.body)),
        ),
        h(
          'section',
          { class: 'help__shortcuts' },
          h('h3', {}, text.shortcutsTitle),
          h(
            'dl',
            {},
            ...text.shortcuts.flatMap((s) => [
              h('dt', {}, h('kbd', {}, s.keys)),
              h('dd', {}, s.action),
            ]),
          ),
        ),
        h(
          'p',
          { class: 'help__version' },
          `Cubora, ${format(dict().app.version, { v: __APP_VERSION__ })}`,
        ),
      ),
    );
    helpDialog.showModal();
  }
  // Un clic sur le fond assombri ferme la fenêtre.
  helpDialog.addEventListener('click', (event) => {
    if (event.target === helpDialog) helpDialog.close();
  });

  // ── Rendu ────────────────────────────────────────────────────────────────
  function updateChrome(): void {
    const text = dict();
    const route = parseRoute(location.hash);
    document.documentElement.lang = getLocale();
    document.title = text.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', text.meta.description);

    skipLink.textContent = text.app.skip;
    tagline.textContent = text.app.tagline;
    modes.setAttribute('aria-label', text.app.modes);
    learnLink.textContent = text.app.learn;
    learnLink.href = learnHash(lastLearn);
    libraryLink.textContent = text.app.algorithms;
    libraryLink.href = libraryHash(lastSet);
    for (const [link, mode] of [
      [learnLink, 'learn'],
      [libraryLink, 'algorithms'],
    ] as const) {
      if (route.mode === mode) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }

    languageSelect.value = getLocale();
    languageCode.textContent = getLocale().toUpperCase();
    languageSelect.setAttribute('aria-label', text.app.language);
    helpButton.lastElementChild!.textContent = text.app.help;
    canvasHolder.setAttribute('aria-label', text.player.cube);
    fallback.textContent = text.app.noWebgl;
    centerButton.title = text.player.viewReset;
    centerButton.setAttribute('aria-label', text.player.viewReset);
    flipButton.lastElementChild!.textContent = below
      ? text.player.viewAbove
      : text.player.viewBelow;
    flipButton.setAttribute('aria-pressed', String(below));
    stage.setAttribute('aria-label', text.player.cube);
  }

  function render(): void {
    const route = parseRoute(location.hash);
    const go = (hash: string) => {
      if (location.hash === hash) render();
      else location.hash = hash;
    };
    if (route.mode === 'learn') {
      lastLearn = route.chapter;
      panel.replaceChildren(renderLearn({ player, go }, route.chapter));
    } else {
      lastSet = route.set;
      const remember = (hash: string) => history.replaceState(null, '', hash);
      panel.replaceChildren(renderLibrary({ player, go, remember }, route.set, route.caseId));
    }
    panel.dataset.mode = route.mode;
    // L'étage travaillé donne sa couleur à la scène et aux repères (voir [data-layer] dans le CSS).
    document.documentElement.dataset.layer =
      route.mode === 'learn' ? findChapter(route.chapter)!.layer : 'library';
    updateChrome();
    player.refresh();
  }

  let shownPage = '';
  addEventListener('hashchange', () => {
    render();
    // Nouvelle page : on repart du haut. (Le choix d'un cas ne recharge rien.)
    const page = location.hash.split('/').slice(0, 3).join('/');
    if (page !== shownPage) {
      panel.scrollTop = 0;
      if (matchMedia('(max-width: 899px)').matches) scrollTo({ top: 0 });
    }
    shownPage = page;
  });
  onLocaleChange(render);

  // ── Clavier ──────────────────────────────────────────────────────────────
  addEventListener('keydown', (event) => {
    const target = event.target instanceof Element ? event.target : document.body;
    if (event.ctrlKey || event.metaKey || event.altKey || helpDialog.open) return;
    if (target.closest('input, select, textarea')) return;
    const onButton = Boolean(target.closest('button, a'));

    if (event.key === ' ' && !onButton) player.toggle();
    else if (event.key === 'ArrowRight') void player.step(1);
    else if (event.key === 'ArrowLeft') void player.step(-1);
    else if (event.key === 'Home') player.seek(0);
    else if (player.program?.free && /^[udrlfb]$/i.test(event.key)) {
      player.push({
        family: event.key.toUpperCase() as FamilyName,
        amount: event.shiftKey ? 3 : 1,
      });
    } else return;
    event.preventDefault();
  });

  render();
  shownPage = location.hash.split('/').slice(0, 3).join('/');
}
