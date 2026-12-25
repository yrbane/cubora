/**
 * Lecteur : joue une formule sur le cube, mouvement par mouvement.
 * Il possède la ligne de temps (source de vérité) et pilote l'afficheur 3D.
 */
import { colorAt, type CubeState } from '../core/cube';
import { FACES } from '../core/geometry';
import type { Move } from '../core/moves';
import { formatMove, invertMove } from '../core/notation';
import { Timeline } from '../core/timeline';
import { dict, format } from '../i18n';
import type { CubeDisplay } from '../render/CubeView';
import { DARK_FACES, FACE_COLORS } from '../render/palette';
import { h, icon, ICONS } from './dom';

export interface Program {
  /** Ce qui est joué, affiché au-dessus de la formule. */
  title: string;
  start: CubeState;
  moves: readonly Move[];
  /** Autocollants affichés en couleur. */
  mask: readonly boolean[];
  /** Cube libre : l'utilisateur ajoute lui-même les mouvements. */
  free?: boolean;
}

const SPEEDS = [
  { label: '0.5×', duration: 900 },
  { label: '1×', duration: 460 },
  { label: '2×', duration: 220 },
];

/** Couleur du centre de la face que `move` fait tourner, ou -1 si ce n'est pas une face. */
export function faceColorOf(state: CubeState, move: Move): number {
  const face = (FACES as readonly string[]).indexOf(move.family);
  return face < 0 ? -1 : colorAt(state, face * 9 + 4);
}

/** Habille une pastille de mouvement avec la couleur de la face à tourner. */
export function paintChip(chip: HTMLElement, color: number): void {
  chip.classList.toggle('chip--face', color >= 0);
  chip.classList.toggle('chip--dark', DARK_FACES.includes(color));
  if (color >= 0) chip.style.setProperty('--chip', FACE_COLORS[color]);
  else chip.style.removeProperty('--chip');
}

export class Player {
  readonly element: HTMLElement;
  timeline = new Timeline(new Uint8Array(54));
  program?: Program;

  private playing = false;
  /** Change à chaque interruption : une lecture en cours sait ainsi qu'elle doit s'arrêter. */
  private run = 0;
  private speed = 1;
  private listeners = new Set<() => void>();
  private chips: HTMLElement[] = [];

  private title = h('p', { class: 'transport__title' });
  private count = h('p', { class: 'transport__count', 'aria-live': 'off' });
  private strip = h('div', { class: 'transport__strip' });
  private range = h('input', {
    class: 'transport__range',
    type: 'range',
    min: 0,
    step: 1,
    onInput: () => this.seek(Number(this.range.value)),
  });
  private buttons = {
    restart: this.button('restart', () => this.seek(0)),
    prev: this.button('prev', () => void this.step(-1)),
    play: this.button('play', () => this.toggle(), 'transport__button--main'),
    next: this.button('next', () => void this.step(1)),
  };
  private speedButton = h('button', {
    class: 'transport__speed',
    type: 'button',
    onClick: () => {
      this.speed = (this.speed + 1) % SPEEDS.length;
      this.refresh();
    },
  });

  constructor(private view: CubeDisplay) {
    this.element = h(
      'div',
      { class: 'transport' },
      h('div', { class: 'transport__head' }, this.title, this.count),
      this.strip,
      h(
        'div',
        { class: 'transport__controls' },
        this.buttons.restart,
        this.buttons.prev,
        this.buttons.play,
        this.buttons.next,
        this.range,
        this.speedButton,
      ),
    );
  }

  private button(name: keyof typeof ICONS, onClick: () => void, extra = ''): HTMLButtonElement {
    return h(
      'button',
      { class: `transport__button ${extra}`, type: 'button', onClick },
      icon(name),
    );
  }

  // ── Chargement ────────────────────────────────────────────────────────────

  load(program: Program): void {
    this.halt();
    this.program = program;
    this.timeline = new Timeline(program.start, program.moves);
    this.view.setState(program.start, program.mask);
    this.view.setTurnHandler(program.free ? (move) => this.push(move) : null);
    this.buildChips();
    this.refresh();
    this.emit();
  }

  /** Cube libre : joue un mouvement choisi par l'utilisateur et l'ajoute à l'historique. */
  push(move: Move): void {
    if (!this.program?.free) return;
    this.halt();
    this.timeline.push({ family: move.family, amount: move.amount });
    this.buildChips();
    void this.step(1);
  }

  // ── Transport ─────────────────────────────────────────────────────────────

  get index(): number {
    return this.timeline.index;
  }

  get isPlaying(): boolean {
    return this.playing;
  }

  toggle(): void {
    if (this.playing) this.pause();
    else void this.play();
  }

  pause(): void {
    this.halt();
    this.refresh();
  }

  async play(): Promise<void> {
    if (!this.timeline.length) return;
    if (this.timeline.atEnd) this.seek(0);
    const run = ++this.run;
    this.playing = true;
    this.refresh();
    while (run === this.run && !this.timeline.atEnd) {
      if (!(await this.advance(1))) break;
    }
    if (run === this.run) {
      this.playing = false;
      this.refresh();
    }
  }

  /** Avance (+1) ou recule (-1) d'un mouvement, en mettant la lecture en pause. */
  async step(direction: 1 | -1): Promise<void> {
    this.halt();
    await this.advance(direction);
  }

  seek(index: number): void {
    this.halt();
    this.timeline.seek(index);
    this.view.setState(this.timeline.state);
    this.refresh();
    this.emit();
  }

  private halt(): void {
    this.run++;
    this.playing = false;
  }

  private advance(direction: 1 | -1): Promise<boolean> {
    const t = this.timeline;
    if (direction === 1 ? t.atEnd : t.atStart) return Promise.resolve(false);
    const from = t.state;
    const move = direction === 1 ? t.moves[t.index] : invertMove(t.moves[t.index - 1]);
    t.seek(t.index + direction);
    this.refresh();
    this.emit();
    return this.view.animate(from, move, SPEEDS[this.speed].duration);
  }

  // ── Affichage ─────────────────────────────────────────────────────────────

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }

  private buildChips(): void {
    const t = this.timeline;
    this.chips = t.moves.map((move, i) => {
      const chip = h(
        'button',
        { class: 'chip', type: 'button', onClick: () => this.seek(i + 1) },
        formatMove(move),
      );
      paintChip(chip, faceColorOf(t.stateAt(i), move));
      return chip;
    });

    // Les mouvements d'une même parenthèse restent visuellement soudés.
    const nodes: HTMLElement[] = [];
    let group: HTMLElement | undefined;
    let groupId: number | undefined;
    t.moves.forEach((move, i) => {
      if (move.group === undefined) {
        group = undefined;
        nodes.push(this.chips[i]);
      } else {
        if (!group || groupId !== move.group) {
          group = h('span', { class: 'transport__group' });
          nodes.push(group);
        }
        group.append(this.chips[i]);
      }
      groupId = move.group;
    });

    if (!nodes.length) {
      const text = this.program?.free ? dict().player.free : dict().player.empty;
      nodes.push(h('p', { class: 'transport__empty' }, text));
    }
    this.strip.replaceChildren(...nodes);
  }

  /** Met à jour libellés, boutons et pastilles. À rappeler après un changement de langue. */
  refresh(): void {
    const text = dict().player;
    const t = this.timeline;
    this.title.textContent = this.program?.title ?? '';
    this.count.textContent = t.length ? format(text.moveOf, { i: t.index, n: t.length }) : '';

    const label = (button: HTMLElement, value: string) => {
      button.setAttribute('aria-label', value);
      button.title = value;
    };
    label(this.buttons.restart, text.restart);
    label(this.buttons.prev, text.prev);
    label(this.buttons.next, text.next);
    label(this.buttons.play, this.playing ? text.pause : text.play);
    label(this.speedButton, text.speed);
    this.range.setAttribute('aria-label', text.position);
    this.strip.setAttribute('aria-label', text.position);
    this.strip.setAttribute('role', 'group');
    this.buttons.play.firstElementChild!.innerHTML = this.playing ? ICONS.pause : ICONS.play;
    this.speedButton.textContent = SPEEDS[this.speed].label;

    this.buttons.restart.disabled = this.buttons.prev.disabled = t.atStart;
    this.buttons.next.disabled = t.atEnd;
    this.buttons.play.disabled = !t.length;
    this.range.max = String(t.length);
    this.range.value = String(t.index);
    this.range.disabled = !t.length;
    // Part déjà jouée, pour remplir la rainure du curseur.
    this.range.style.setProperty('--progress', `${t.length ? (t.index / t.length) * 100 : 0}%`);

    this.chips.forEach((chip, i) => {
      // Cube libre : l'historique reste lisible, rien n'est « déjà joué ».
      chip.classList.toggle('is-done', i < t.index && !this.program?.free);
      if (i === t.index) chip.setAttribute('aria-current', 'step');
      else chip.removeAttribute('aria-current');
    });
    const current = this.chips[Math.min(t.index, this.chips.length - 1)];
    if (current) {
      const left = current.offsetLeft - this.strip.clientWidth / 2 + current.offsetWidth / 2;
      this.strip.scrollTo({ left, behavior: this.playing ? 'smooth' : 'auto' });
    }
  }
}
