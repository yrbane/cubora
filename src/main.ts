/**
 * Point d'entrée : charge la police et les styles, choisit la langue, démarre l'application.
 */
import '@fontsource-variable/rubik';
import './styles/main.css';
import { initLocale } from './i18n';
import { FACE_COLORS, MUTED_COLOR } from './render/palette';
import { startApp } from './ui/app';

// Les couleurs du cube sont définies une seule fois (palette.ts) et exposées au CSS.
const names = ['yellow', 'orange', 'green', 'white', 'red', 'blue'];
names.forEach((name, i) => document.documentElement.style.setProperty(`--${name}`, FACE_COLORS[i]));
document.documentElement.style.setProperty('--muted-sticker', MUTED_COLOR);

initLocale();
startApp(document.getElementById('app')!);
