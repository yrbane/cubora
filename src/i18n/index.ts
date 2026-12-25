/**
 * Internationalisation.
 *
 * Chaque langue est un objet de même forme que le français (`Dictionary`).
 * On accède aux textes par propriétés typées (`dict().player.play`) : une clé
 * manquante ou mal orthographiée est une erreur de compilation, pas un texte vide à l'écran.
 */
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr, type Dictionary } from './fr';

export type { Dictionary };

export const LOCALES = { fr, en, es, de } as const satisfies Record<string, Dictionary>;
export type LocaleCode = keyof typeof LOCALES;
export const LOCALE_CODES = Object.keys(LOCALES) as LocaleCode[];
export const DEFAULT_LOCALE: LocaleCode = 'en';

const STORAGE_KEY = 'cubora.locale';
const isLocale = (code: unknown): code is LocaleCode => typeof code === 'string' && code in LOCALES;

/**
 * Choisit la langue : le choix enregistré s'il existe, sinon la première langue
 * du navigateur que l'application connaît (« fr-CA » → « fr »), sinon l'anglais.
 */
export function detectLocale(preferred: readonly string[], stored?: string | null): LocaleCode {
  if (isLocale(stored)) return stored;
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0];
    if (isLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}

/** Remplace les paramètres `{nom}` d'un texte. */
export function format(template: string, params: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in params ? String(params[name]) : whole,
  );
}

let current: LocaleCode = DEFAULT_LOCALE;
const listeners = new Set<() => void>();

export const getLocale = () => current;
export const dict = (): Dictionary => LOCALES[current];

/** Texte d'une table à clés dynamiques (groupes, noms de cas) ; renvoie la clé si elle est absente. */
export const lookup = (table: Record<string, string>, key: string) => table[key] ?? key;

export function setLocale(code: LocaleCode): void {
  current = code;
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Stockage indisponible (navigation privée) : la langue vaut pour la session.
  }
  listeners.forEach((listener) => listener());
}

/** Lit la langue enregistrée ou celle du navigateur. À appeler une fois au démarrage. */
export function initLocale(): void {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    // voir setLocale
  }
  current = detectLocale(navigator.languages ?? [navigator.language], stored);
}

export function onLocaleChange(listener: () => void): void {
  listeners.add(listener);
}
