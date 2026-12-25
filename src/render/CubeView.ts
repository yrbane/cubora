/**
 * Rendu WebGL du cube (Three.js).
 *
 * Principe : les 26 petits cubes ne changent jamais de place. Pour jouer un mouvement,
 * on fait pivoter la couche concernée, puis on la remet à zéro et on recolore les
 * autocollants d'après l'état logique. Le cube étant symétrique, le raccord est invisible,
 * et l'affichage ne peut pas dériver par rapport au modèle.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { applyMove, colorAt, type CubeState } from '../core/cube';
import { turnFromDrag } from '../core/drag';
import { FACELETS, type Axis, type Vec3 } from '../core/geometry';
import { MOVE_FAMILIES, quarterTurns, type Move, type MoveFamily } from '../core/moves';
import { BODY_COLOR, FACE_COLORS, MUTED_COLOR } from './palette';

/** Ce que l'interface attend d'un afficheur de cube (permet un repli sans WebGL). */
export interface CubeDisplay {
  /** Affiche un état immédiatement, en interrompant toute animation. */
  setState(state: CubeState, mask?: readonly boolean[]): void;
  /** Anime `move` depuis `from`. Résout `false` si l'animation a été interrompue. */
  animate(from: CubeState, move: Move, duration: number): Promise<boolean>;
  /** Regarde le cube par-dessus (défaut) ou par-dessous. */
  setBelow(below: boolean): void;
  resetView(): void;
  /**
   * Active la rotation des faces au glisser : `handler` reçoit le mouvement demandé.
   * Avec `null`, glisser sur le cube fait seulement tourner la vue.
   */
  setTurnHandler(handler: ((move: Move) => void) | null): void;
}

/** Afficheur inerte, utilisé quand WebGL est indisponible. */
export class NullCubeDisplay implements CubeDisplay {
  setState(): void {}
  animate(): Promise<boolean> {
    return Promise.resolve(true);
  }
  setBelow(): void {}
  resetView(): void {}
  setTurnHandler(): void {}
}

const DEFAULT_AZIMUTH = 0.62;
const DEFAULT_ELEVATION = 0.5;
const MAX_ELEVATION = 1.35;
const FIELD_OF_VIEW = 30;
/** Rayon de la sphère dans laquelle le cube doit tenir à l'écran. */
const FIT_RADIUS = 2.75;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function roundedSquare(size: number, radius: number): THREE.Shape {
  const h = size / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-h + radius, -h);
  shape.lineTo(h - radius, -h);
  shape.quadraticCurveTo(h, -h, h, -h + radius);
  shape.lineTo(h, h - radius);
  shape.quadraticCurveTo(h, h, h - radius, h);
  shape.lineTo(-h + radius, h);
  shape.quadraticCurveTo(-h, h, -h, h - radius);
  shape.lineTo(-h, -h + radius);
  shape.quadraticCurveTo(-h, -h, -h + radius, -h);
  return shape;
}

/** Ombre douce posée sous le cube : un simple dégradé radial. */
function shadowTexture(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(20, 22, 40, 0.42)');
  gradient.addColorStop(0.55, 'rgba(20, 22, 40, 0.14)');
  gradient.addColorStop(1, 'rgba(20, 22, 40, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

interface Animation {
  cubies: THREE.Object3D[];
  axis: THREE.Vector3;
  angle: number;
  start: number;
  duration: number;
  finalState: CubeState;
  resolve: (completed: boolean) => void;
}

export class CubeView implements CubeDisplay {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 100);
  private root = new THREE.Group();
  private pivot = new THREE.Group();
  private cubies: { group: THREE.Group; pos: Vec3 }[] = [];
  private stickers: THREE.Mesh[] = [];
  private stickerMaterials: THREE.MeshStandardMaterial[];
  private mutedMaterial: THREE.MeshStandardMaterial;
  private shadow: THREE.Mesh;
  private mask: readonly boolean[] = Array<boolean>(54).fill(true);
  private animation?: Animation;
  private turnHandler?: (move: Move) => void;
  private raycaster = new THREE.Raycaster();
  private dirty = true;
  private distance = 12;

  // Caméra : angles courants et angles visés (la vue glisse vers sa cible).
  private azimuth = DEFAULT_AZIMUTH;
  private elevation = DEFAULT_ELEVATION;
  private targetAzimuth = DEFAULT_AZIMUTH;
  private targetElevation = DEFAULT_ELEVATION;
  private reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(private container: HTMLElement) {
    // Lève une erreur si WebGL est indisponible : l'appelant bascule sur NullCubeDisplay.
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.append(this.renderer.domElement);

    // Éclairage de studio : un environnement neutre pour les reflets du plastique,
    // plus une lumière principale qui donne du relief aux trois faces visibles.
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.5;
    // La lumière principale est accrochée à la caméra (au-dessus, à gauche de l'œil) :
    // les faces regardées restent éclairées, même quand on passe sous le cube.
    const key = new THREE.DirectionalLight(0xffffff, 1.25);
    key.position.set(-3, 6, 1);
    this.camera.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.6);
    fill.position.set(2, -9, 3);
    this.scene.add(this.camera, fill, new THREE.AmbientLight(0xffffff, 0.4));

    this.stickerMaterials = FACE_COLORS.map(
      // Autocollants vernis : un reflet net par-dessus une couleur franche.
      (color) =>
        new THREE.MeshPhysicalMaterial({
          color,
          roughness: 0.36,
          clearcoat: 0.6,
          clearcoatRoughness: 0.22,
        }),
    );
    this.mutedMaterial = new THREE.MeshStandardMaterial({ color: MUTED_COLOR, roughness: 0.7 });
    this.buildCube();

    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.5, 7.5),
      new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = -2.15;
    this.scene.add(this.root, this.shadow);
    this.root.add(this.pivot);

    this.bindPointer();
    new ResizeObserver(() => this.resize()).observe(container);
    this.resize();
    this.renderer.setAnimationLoop((time) => this.frame(time));
  }

  private buildCube(): void {
    const body = new THREE.MeshPhysicalMaterial({
      color: BODY_COLOR,
      roughness: 0.42,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
    });
    const bodyGeometry = new RoundedBoxGeometry(0.985, 0.985, 0.985, 3, 0.085);
    const stickerGeometry = new THREE.ShapeGeometry(roundedSquare(0.83, 0.13), 6);
    const byPosition = new Map<string, THREE.Group>();

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (!x && !y && !z) continue;
          const group = new THREE.Group();
          group.position.set(x, y, z);
          group.add(new THREE.Mesh(bodyGeometry, body));
          this.root.add(group);
          this.cubies.push({ group, pos: [x, y, z] });
          byPosition.set(`${x},${y},${z}`, group);
        }
      }
    }

    FACELETS.forEach((facelet) => {
      const sticker = new THREE.Mesh(stickerGeometry, this.mutedMaterial);
      const normal = new THREE.Vector3(...facelet.normal);
      sticker.position.copy(normal).multiplyScalar(0.4945);
      sticker.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      byPosition.get(facelet.pos.join(','))!.add(sticker);
      this.stickers.push(sticker);
    });
  }

  // ── État et animation ─────────────────────────────────────────────────────

  setState(state: CubeState, mask?: readonly boolean[]): void {
    this.cancelAnimation();
    if (mask) this.mask = mask;
    this.paint(state);
  }

  animate(from: CubeState, move: Move, duration: number): Promise<boolean> {
    this.cancelAnimation();
    this.paint(from);
    const { axis, layers } = MOVE_FAMILIES[move.family] as MoveFamily;
    const cubies = this.cubies.filter((c) => layers.includes(c.pos[axis])).map((c) => c.group);
    cubies.forEach((c) => this.pivot.add(c));
    const turns = quarterTurns(move);
    return new Promise((resolve) => {
      this.animation = {
        cubies,
        axis: new THREE.Vector3(axis === 0 ? 1 : 0, axis === 1 ? 1 : 0, axis === 2 ? 1 : 0),
        angle: (turns * Math.PI) / 2,
        start: performance.now(),
        duration: duration * (Math.abs(turns) === 2 ? 1.35 : 1),
        finalState: applyMove(from, move),
        resolve,
      };
    });
  }

  private paint(state: CubeState): void {
    this.stickers.forEach((sticker, p) => {
      sticker.material = this.mask[state[p]]
        ? this.stickerMaterials[colorAt(state, p)]
        : this.mutedMaterial;
    });
    this.dirty = true;
  }

  /** Remet la couche en place ; les autocollants prendront ensuite leurs nouvelles couleurs. */
  private releasePivot(animation: Animation): void {
    this.pivot.quaternion.identity();
    animation.cubies.forEach((c) => this.root.add(c));
    this.animation = undefined;
    this.dirty = true;
  }

  private cancelAnimation(): void {
    const animation = this.animation;
    if (!animation) return;
    this.releasePivot(animation);
    animation.resolve(false);
  }

  // ── Caméra ────────────────────────────────────────────────────────────────

  setBelow(below: boolean): void {
    this.targetElevation = below ? -DEFAULT_ELEVATION : DEFAULT_ELEVATION;
    this.snapIfReducedMotion();
  }

  resetView(): void {
    this.targetAzimuth = DEFAULT_AZIMUTH;
    this.targetElevation = DEFAULT_ELEVATION;
    this.snapIfReducedMotion();
  }

  private snapIfReducedMotion(): void {
    if (this.reducedMotion) {
      this.azimuth = this.targetAzimuth;
      this.elevation = this.targetElevation;
    }
    this.dirty = true;
  }

  setTurnHandler(handler: ((move: Move) => void) | null): void {
    this.turnHandler = handler ?? undefined;
  }

  /** Autocollant sous le pointeur : son indice, -1 si l'on touche le plastique, undefined hors du cube. */
  private pick(event: PointerEvent): number | undefined {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((event.clientY - rect.top) / rect.height) * 2,
    );
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(pointer, this.camera);
    const hit = this.raycaster.intersectObjects(this.root.children, true)[0];
    return hit && this.stickers.indexOf(hit.object as THREE.Mesh);
  }

  /**
   * Déduit le mouvement d'un glissé de (dx, dy) pixels sur un autocollant : on compare le geste
   * aux deux directions possibles de l'autocollant, telles qu'elles apparaissent à l'écran.
   */
  private turnFor(sticker: number, dx: number, dy: number): Move {
    const { pos, normal } = FACELETS[sticker];
    const center = new THREE.Vector3(...pos).addScaledVector(new THREE.Vector3(...normal), 0.5);
    const origin = center.clone().project(this.camera);
    let best = { axis: 0 as Axis, score: 0 };
    for (const axis of [0, 1, 2] as const) {
      if (normal[axis] !== 0) continue;
      const tip = center.clone();
      tip.setComponent(axis, tip.getComponent(axis) + 1);
      tip.project(this.camera);
      // Repère de l'écran : x vers la droite, y vers le bas (l'inverse du repère projeté).
      const sx = tip.x - origin.x;
      const sy = origin.y - tip.y;
      const score = (dx * sx + dy * sy) / Math.hypot(sx, sy);
      if (Math.abs(score) > Math.abs(best.score)) best = { axis, score };
    }
    return turnFromDrag(pos, normal, best.axis, best.score > 0 ? 1 : -1);
  }

  private bindPointer(): void {
    const canvas = this.renderer.domElement;
    /** Distance (px) à partir de laquelle un glissé sur un autocollant devient un mouvement. */
    const threshold = 14;
    let last: { x: number; y: number } | undefined;
    // Geste en cours : tourner la vue, tourner une face, ou rien (cube touché en pleine animation).
    let gesture:
      | { kind: 'orbit' }
      | { kind: 'turn'; sticker: number; x: number; y: number }
      | { kind: 'none' } = {
      kind: 'orbit',
    };

    canvas.addEventListener('pointerdown', (event) => {
      last = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
      const sticker = this.turnHandler ? this.pick(event) : undefined;
      if (sticker === undefined) gesture = { kind: 'orbit' };
      else if (sticker < 0 || this.animation) gesture = { kind: 'none' };
      else gesture = { kind: 'turn', sticker, ...last };
    });
    canvas.addEventListener('pointermove', (event) => {
      if (!last) return;
      if (gesture.kind === 'turn') {
        const dx = event.clientX - gesture.x;
        const dy = event.clientY - gesture.y;
        if (Math.hypot(dx, dy) < threshold) return;
        const move = this.turnFor(gesture.sticker, dx, dy);
        gesture = { kind: 'none' }; // un geste = un mouvement
        this.turnHandler?.(move);
        return;
      }
      if (gesture.kind === 'none') return;
      const sensitivity = 0.0085;
      this.targetAzimuth -= (event.clientX - last.x) * sensitivity;
      this.targetElevation = THREE.MathUtils.clamp(
        this.targetElevation + (event.clientY - last.y) * sensitivity,
        -MAX_ELEVATION,
        MAX_ELEVATION,
      );
      // Pendant le geste, la vue suit le doigt sans retard.
      this.azimuth = this.targetAzimuth;
      this.elevation = this.targetElevation;
      last = { x: event.clientX, y: event.clientY };
      this.dirty = true;
    });
    const release = () => (last = undefined);
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
  }

  private resize(): void {
    const { clientWidth: width, clientHeight: height } = this.container;
    if (!width || !height) return;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    // Recule la caméra pour que le cube tienne en entier, en largeur comme en hauteur.
    const vertical = THREE.MathUtils.degToRad(FIELD_OF_VIEW / 2);
    const horizontal = Math.atan(Math.tan(vertical) * this.camera.aspect);
    this.distance = FIT_RADIUS / Math.sin(Math.min(vertical, horizontal));
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  // ── Boucle de rendu (ne dessine que si quelque chose a changé) ────────────

  private frame(time: number): void {
    const animation = this.animation;
    if (animation) {
      const t = Math.min(1, (time - animation.start) / animation.duration);
      if (t >= 1) {
        this.releasePivot(animation);
        this.paint(animation.finalState);
        animation.resolve(true);
      } else {
        this.pivot.quaternion.setFromAxisAngle(animation.axis, animation.angle * easeInOut(t));
        this.dirty = true;
      }
    }

    const da = this.targetAzimuth - this.azimuth;
    const de = this.targetElevation - this.elevation;
    if (Math.abs(da) > 1e-4 || Math.abs(de) > 1e-4) {
      this.azimuth += da * 0.14;
      this.elevation += de * 0.14;
      this.dirty = true;
    }

    if (!this.dirty) return;
    this.dirty = false;
    const cos = Math.cos(this.elevation);
    this.camera.position.set(
      this.distance * Math.sin(this.azimuth) * cos,
      this.distance * Math.sin(this.elevation),
      this.distance * Math.cos(this.azimuth) * cos,
    );
    this.camera.lookAt(0, 0, 0);
    // L'ombre est au sol : vue par-dessous, elle masquerait le cube.
    (this.shadow.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.clamp(
      this.elevation * 4,
      0,
      1,
    );
    this.renderer.render(this.scene, this.camera);
  }
}
