/**
 * Mode « Apprendre » : le cours chapitre par chapitre, avec ses démonstrations,
 * le pavé de notation et la résolution guidée.
 */
import { applyAlg, solvedState, type CubeState } from '../core/cube';
import { maskFor } from '../core/masks';
import type { FamilyName, Move } from '../core/moves';
import { formatAlg, parseAlg } from '../core/notation';
import { randomScramble } from '../core/scramble';
import { setupFor } from '../core/setup';
import { flattenSolution, solveBeginner, type SolveStage, type SolveStep } from '../core/solver';
import {
  CHAPTERS,
  chapterOfStage,
  findChapter,
  type Chapter,
  type ChapterId,
  type Demo,
} from '../data/lessons';
import { dict, format } from '../i18n';
import { diagramSvg } from '../render/diagram';
import { h, icon } from './dom';
import { faceColorOf, paintChip, type Player } from './player';
import { doneCount, isDone, markDone } from './progress';

export interface LearnContext {
  player: Player;
  /** Change de page (met à jour l'adresse). */
  go(hash: string): void;
}

interface DemoText {
  title: string;
  text: string;
}

export const learnHash = (chapter: ChapterId) => `#/learn/${chapter}`;

/** Dernière démonstration regardée dans chaque chapitre (conservée entre deux visites). */
const selectedDemo = new Map<ChapterId, string>();

/** Résolution guidée en cours ; survit aux changements de langue et de chapitre. */
let practice: { scramble: Move[]; start: CubeState; stages: SolveStage[] } | undefined;

/** Désabonnement du lecteur pour le chapitre affiché. */
let unsubscribe: (() => void) | undefined;

// ── Repère de chapitre : quel étage du cube est concerné ────────────────────

function layerGlyph(layer: Chapter['layer']): HTMLElement {
  const lit = { intro: [], white: [2], middle: [1], yellow: [0], practice: [0, 1, 2] }[layer];
  return h(
    'span',
    { class: `layers layers--${layer}`, 'aria-hidden': 'true' },
    ...[0, 1, 2].map((row) => h('i', { class: (lit as number[]).includes(row) ? 'is-lit' : '' })),
  );
}

// ── Démonstrations ──────────────────────────────────────────────────────────

function demoStart(demo: Demo): CubeState {
  return applyAlg(solvedState(), setupFor(parseAlg(demo.alg)));
}

function loadDemo(ctx: LearnContext, chapter: Chapter, demo: Demo): void {
  const text = (dict().chapters[chapter.id].demos as Record<string, DemoText>)[demo.id];
  ctx.player.load({
    title: text.title,
    start: demoStart(demo),
    moves: parseAlg(demo.alg),
    mask: maskFor(demo.mask),
  });
}

function demoList(ctx: LearnContext, chapter: Chapter): HTMLElement {
  const texts = dict().chapters[chapter.id].demos as Record<string, DemoText>;
  const current = selectedDemo.get(chapter.id) ?? chapter.demos[0].id;
  const items = chapter.demos.map((demo) => {
    const moves = parseAlg(demo.alg);
    const button = h(
      'button',
      {
        class: 'demo',
        type: 'button',
        'aria-pressed': String(demo.id === current),
        onClick: () => {
          selectedDemo.set(chapter.id, demo.id);
          items.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
          loadDemo(ctx, chapter, demo);
          if (moves.length) void ctx.player.play();
        },
      },
      h('span', {
        class: 'demo__diagram',
        // La dernière couche se lit mieux vue de dessus ; le reste, en perspective.
        html: diagramSvg(
          demoStart(demo),
          maskFor(demo.mask),
          chapter.layer === 'yellow' ? 'top' : 'iso',
        ),
      }),
      h(
        'span',
        { class: 'demo__body' },
        h('strong', { class: 'demo__title' }, texts[demo.id].title),
        h('span', { class: 'demo__text' }, texts[demo.id].text),
        moves.length ? h('span', { class: 'formula' }, demo.alg) : null,
      ),
      h('span', { class: 'demo__cue' }, icon(moves.length ? 'play' : 'eye'), dict().learn.watch),
    );
    return button;
  });
  return h('div', { class: 'demos' }, ...items);
}

// ── Pavé de notation ────────────────────────────────────────────────────────

function notationPad(ctx: LearnContext): HTMLElement {
  const text = dict().notation;
  const faceButtons: { button: HTMLElement; move: Move }[] = [];

  const moveButton = (family: FamilyName, amount: 1 | 2 | 3) => {
    const move: Move = { family, amount };
    const button = h(
      'button',
      { class: 'chip chip--pad', type: 'button', onClick: () => ctx.player.push(move) },
      formatAlg([move]),
    );
    if ('UDRLFB'.includes(family)) faceButtons.push({ button, move });
    return button;
  };

  const row = (label: string, families: FamilyName[], amounts: (1 | 2 | 3)[]) =>
    h(
      'div',
      { class: 'pad__row' },
      h('h3', { class: 'pad__label' }, label),
      h(
        'div',
        { class: 'pad__keys' },
        ...families.map((family) =>
          h(
            'span',
            { class: 'pad__family' },
            ...amounts.map((amount) => moveButton(family, amount)),
            family in dict().faces
              ? h(
                  'span',
                  { class: 'pad__name' },
                  dict().faces[family as keyof ReturnType<typeof dict>['faces']],
                )
              : null,
          ),
        ),
      ),
    );

  // La couleur des pastilles suit les centres : après une rotation du cube, elle change.
  const recolor = () => {
    const state = ctx.player.timeline.state;
    const colors = dict().colors;
    for (const { button, move } of faceButtons) {
      const color = faceColorOf(state, move);
      paintChip(button, color);
      button.title = format(dict().player.turnFace, { color: colors[color] });
    }
  };
  unsubscribe = ctx.player.subscribe(recolor);

  const pad = h(
    'div',
    { class: 'pad' },
    row(text.faces, ['U', 'D', 'R', 'L', 'F', 'B'], [1, 3, 2]),
    h('h3', { class: 'pad__title' }, text.advancedTitle),
    h('p', { class: 'pad__note' }, text.advanced),
    row(text.wide, ['u', 'd', 'r', 'l', 'f', 'b'], [1, 3]),
    row(text.slices, ['M', 'E', 'S'], [1, 3]),
    row(text.rotations, ['x', 'y', 'z'], [1, 3]),
    h(
      'div',
      { class: 'pad__actions' },
      h(
        'button',
        { class: 'button', type: 'button', onClick: () => void ctx.player.step(-1) },
        icon('undo'),
        text.undo,
      ),
      h(
        'button',
        { class: 'button', type: 'button', onClick: () => loadFreeCube(ctx) },
        icon('restart'),
        text.reset,
      ),
    ),
  );
  queueMicrotask(recolor);
  return pad;
}

function loadFreeCube(ctx: LearnContext): void {
  ctx.player.load({
    title: dict().chapters.notation.title,
    start: solvedState(),
    moves: [],
    mask: maskFor('full'),
    free: true,
  });
}

// ── Résolution guidée ───────────────────────────────────────────────────────

function stepLabel(step: SolveStep): string {
  const text = dict().practice;
  if (step.kind === 'piece' && step.colors) {
    const colors = step.colors.map((c) => dict().colors[c]).join('-');
    return format(step.colors.length === 2 ? text.edge : text.corner, { colors });
  }
  return text[step.kind as 'eject' | 'alg' | 'adjust'];
}

function loadPractice(ctx: LearnContext): void {
  if (!practice) {
    ctx.player.load({
      title: dict().chapters.practice.title,
      start: solvedState(),
      moves: [],
      mask: maskFor('full'),
    });
    return;
  }
  ctx.player.load({
    title: dict().chapters.practice.short,
    start: practice.start,
    moves: flattenSolution(practice.stages),
    mask: maskFor('full'),
  });
}

function practiceWidget(ctx: LearnContext, rerender: () => void): HTMLElement {
  const text = dict().practice;
  const scrambleButton = h(
    'button',
    {
      class: 'button button--primary',
      type: 'button',
      onClick: () => {
        const scramble = randomScramble(20);
        const start = applyAlg(solvedState(), scramble);
        practice = { scramble, start, stages: solveBeginner(start) };
        rerender();
      },
    },
    icon('shuffle'),
    practice ? text.again : text.scramble,
  );
  if (!practice) return h('div', { class: 'practice' }, scrambleButton);

  const total = flattenSolution(practice.stages).length;
  const rows: { element: HTMLElement; start: number; end: number }[] = [];
  let offset = 0;

  const stages = practice.stages.map((stage, i) => {
    const chapter = chapterOfStage(stage.id);
    const count = stage.steps.reduce((n, step) => n + step.moves.length, 0);
    const steps = stage.steps.map((step) => {
      const start = offset;
      offset += step.moves.length;
      const element = h(
        'button',
        { class: 'step', type: 'button', onClick: () => ctx.player.seek(start) },
        h('span', { class: 'step__label' }, stepLabel(step)),
        h('span', { class: 'formula' }, formatAlg(step.moves)),
      );
      rows.push({ element, start, end: offset });
      return h('li', {}, element);
    });
    return h(
      'section',
      { class: 'stage-block' },
      h(
        'header',
        { class: 'stage-block__head' },
        layerGlyph(findChapter(chapter)!.layer),
        h('h3', {}, `${i + 1}. ${dict().chapters[chapter].title}`),
        h('span', { class: 'stage-block__count' }, format(dict().learn.moves, { n: count })),
        h('a', { class: 'stage-block__link', href: learnHash(chapter) }, text.lesson),
      ),
      steps.length
        ? h('ol', { class: 'steps' }, ...steps)
        : h('p', { class: 'stage-block__empty' }, text.nothing),
    );
  });

  const solved = h('p', { class: 'practice__solved', hidden: true }, icon('check'), text.solved);
  const highlight = () => {
    const index = ctx.player.index;
    for (const row of rows) {
      row.element.classList.toggle('is-done', index >= row.end);
      const current = index >= row.start && index < row.end;
      if (current) row.element.setAttribute('aria-current', 'step');
      else row.element.removeAttribute('aria-current');
    }
    solved.hidden = index < total;
  };
  unsubscribe = ctx.player.subscribe(highlight);
  queueMicrotask(highlight);

  return h(
    'div',
    { class: 'practice' },
    h(
      'div',
      { class: 'practice__head' },
      scrambleButton,
      h(
        'p',
        { class: 'practice__scramble' },
        h('span', { class: 'practice__label' }, text.scrambleLabel),
        h('span', { class: 'formula' }, formatAlg(practice.scramble)),
      ),
      h('p', { class: 'practice__summary' }, format(text.summary, { n: total })),
    ),
    ...stages,
    solved,
  );
}

// ── Page ────────────────────────────────────────────────────────────────────

function rail(current: ChapterId): HTMLElement {
  const text = dict();
  const nav = h(
    'nav',
    { class: 'rail', 'aria-label': text.learn.title },
    h(
      'p',
      { class: 'rail__progress' },
      format(text.learn.progress, { n: doneCount(), total: CHAPTERS.length }),
    ),
    h(
      'div',
      { class: 'rail__meter', 'aria-hidden': 'true' },
      ...CHAPTERS.map((chapter) =>
        h('i', { class: isDone(chapter.id) ? 'is-done' : '', 'data-layer': chapter.layer }),
      ),
    ),
    h(
      'ol',
      { class: 'rail__list' },
      ...CHAPTERS.map((chapter, i) =>
        h(
          'li',
          {},
          h(
            'a',
            {
              class: isDone(chapter.id) ? 'rail__link is-done' : 'rail__link',
              'data-layer': chapter.layer,
              href: learnHash(chapter.id),
              'aria-current': chapter.id === current ? 'page' : null,
            },
            h('span', { class: 'rail__number' }, i + 1),
            layerGlyph(chapter.layer),
            h('span', { class: 'rail__title' }, text.chapters[chapter.id].short),
            isDone(chapter.id)
              ? h(
                  'span',
                  {
                    class: 'rail__done',
                    title: text.learn.done,
                    'aria-label': text.learn.done,
                    role: 'img',
                  },
                  icon('check'),
                )
              : null,
          ),
        ),
      ),
    ),
  );
  // Sur petit écran la liste défile à l'horizontale : on amène le chapitre courant au centre.
  requestAnimationFrame(() => {
    const list = nav.querySelector<HTMLElement>('.rail__list');
    const link = nav.querySelector<HTMLElement>('[aria-current]');
    if (!list || !link) return;
    const offset = link.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollLeft += offset - (list.clientWidth - link.offsetWidth) / 2;
  });
  return nav;
}

export function renderLearn(ctx: LearnContext, chapterId: ChapterId): HTMLElement {
  unsubscribe?.();
  unsubscribe = undefined;

  const text = dict();
  const chapter = findChapter(chapterId)!;
  const content = text.chapters[chapterId];
  const index = CHAPTERS.indexOf(chapter);
  const previous = CHAPTERS[index - 1];
  const next = CHAPTERS[index + 1];

  const widgetHolder = h('div', {});
  const mountPractice = () => {
    unsubscribe?.();
    widgetHolder.replaceChildren(practiceWidget(ctx, mountPractice));
    loadPractice(ctx);
  };

  if (chapter.widget === 'notation') {
    loadFreeCube(ctx);
    widgetHolder.append(notationPad(ctx));
  } else if (chapter.widget === 'practice') {
    mountPractice();
  } else {
    const selected = chapter.demos.find((d) => d.id === selectedDemo.get(chapterId));
    loadDemo(ctx, chapter, selected ?? chapter.demos[0]);
    widgetHolder.append(demoList(ctx, chapter));
  }

  const article = h(
    'article',
    { class: 'chapter' },
    h(
      'header',
      { class: 'chapter__head' },
      h('p', { class: 'chapter__number' }, format(text.learn.chapter, { i: index + 1 })),
      h('h1', {}, content.title),
      h('p', { class: 'chapter__goal' }, content.goal),
    ),
    ...content.paragraphs.map((paragraph) => h('p', { class: 'chapter__text' }, paragraph)),
    widgetHolder,
    h(
      'aside',
      { class: 'tips' },
      h('h2', {}, text.learn.tips),
      h('ul', {}, ...content.tips.map((tip) => h('li', {}, tip))),
    ),
    h(
      'footer',
      { class: 'chapter__nav' },
      previous
        ? h('a', { class: 'button', href: learnHash(previous.id) }, text.learn.previous)
        : h('span', {}),
      h(
        'button',
        {
          class: 'button button--primary',
          type: 'button',
          onClick: () => {
            markDone(chapterId);
            ctx.go(learnHash(next ? next.id : chapterId));
          },
        },
        icon('check'),
        next ? text.learn.markDone : text.learn.finish,
      ),
    ),
  );

  return h('div', { class: 'learn' }, rail(chapterId), article);
}
