import type { Locale } from '../config';

// Termos mostrados na faixa do glossário da página inicial.
export const glossario: { termo: string; traducao: Record<Locale, string>; texto: Record<Locale, string> }[] = [
  {
    termo: 'Zornhau',
    traducao: { 'pt-br': '“golpe da ira”', en: '“wrath strike”' },
    texto: {
      'pt-br': 'Corte diagonal descendente, saindo do ombro.',
      en: 'A descending diagonal cut, thrown from the shoulder.',
    },
  },
  {
    termo: 'Vor · Nach',
    traducao: { 'pt-br': '“antes” e “depois”', en: '“before” and “after”' },
    texto: {
      'pt-br': 'Quem tem a iniciativa e quem está respondendo.',
      en: 'Who holds the initiative and who is answering.',
    },
  },
  {
    termo: 'Indes',
    traducao: { 'pt-br': '“no mesmo instante”', en: '“in the same instant”' },
    texto: {
      'pt-br': 'Agir durante a ação do adversário, sem esperar que ela termine.',
      en: 'Acting during the opponent’s action, without waiting for it to end.',
    },
  },
  {
    termo: 'Fühlen',
    traducao: { 'pt-br': '“sentir”', en: '“feeling”' },
    texto: {
      'pt-br': 'Ler a pressão na lâmina quando as espadas se tocam.',
      en: 'Reading the pressure on the blade when the swords meet.',
    },
  },
];
