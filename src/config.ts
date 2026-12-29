// Configuração central do site: línguas, domínio oficial de cada uma e redes.

export const LOCALES = ['pt-br', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Domínio oficial de cada língua. Usado no canonical e no hreflang. */
export const HOSTS: Record<Locale, string> = {
  'pt-br': 'https://dasfechtbuch.com.br',
  en: 'https://dasfechtbuch.com',
};

/** Valor do atributo lang do HTML. */
export const HTML_LANG: Record<Locale, string> = {
  'pt-br': 'pt-BR',
  en: 'en',
};

export const NOME_DO_SITE = 'Das Fechtbuch';

export const REDES = [
  { nome: 'Instagram', url: 'https://www.instagram.com/dasfechtbuch' },
  { nome: 'TikTok', url: 'https://www.tiktok.com/@dasfechtbuch' },
  { nome: 'YouTube', url: 'https://www.youtube.com/@dasfechtbuch' },
];

export const CATEGORIAS = ['diario', 'licoes', 'equipamento', 'fontes'] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export function ehLocale(valor: string | undefined): valor is Locale {
  return LOCALES.includes(valor as Locale);
}

export function outraLingua(lang: Locale): Locale {
  return lang === 'pt-br' ? 'en' : 'pt-br';
}

/** Caminho interno com a língua na frente e barra no fim: rota('en', 'folios') -> /en/folios/ */
export function rota(lang: Locale, caminho = ''): string {
  const limpo = caminho.replace(/^\/+|\/+$/g, '');
  return limpo ? `/${lang}/${limpo}/` : `/${lang}/`;
}

/** Endereço completo no domínio oficial da língua. */
export function enderecoOficial(lang: Locale, caminho: string): string {
  return new URL(caminho, HOSTS[lang]).href;
}
