import { getCollection, type CollectionEntry } from 'astro:content';
import { HTML_LANG, type Locale } from '../config';

export type Folio = CollectionEntry<'folios'>;

/** A língua é a primeira pasta do arquivo: pt-br/as-quatro-guardas -> pt-br */
export function linguaDe(folio: Folio): Locale {
  return folio.id.split('/')[0] as Locale;
}

/** O endereço é o resto do caminho: pt-br/as-quatro-guardas -> as-quatro-guardas */
export function enderecoDe(folio: Folio): string {
  return folio.id.split('/').slice(1).join('/');
}

/** Fólios de uma língua, do primeiro ao último. Rascunhos só no modo dev. */
export async function foliosDe(lang: Locale): Promise<Folio[]> {
  const lista = await getCollection(
    'folios',
    ({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.rascunho),
  );
  return lista.sort((a, b) => a.data.folio - b.data.folio);
}

/** A tradução de um fólio é o fólio de mesmo número na outra língua. */
export async function traducaoDe(folio: Folio, lang: Locale): Promise<Folio | undefined> {
  const lista = await foliosDe(lang);
  return lista.find((outro) => outro.data.folio === folio.data.folio);
}

export function romano(numero: number): string {
  const tabela: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let resto = numero;
  let saida = '';
  for (const [valor, simbolo] of tabela) {
    while (resto >= valor) {
      saida += simbolo;
      resto -= valor;
    }
  }
  return saida;
}

export function dataPorExtenso(data: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(HTML_LANG[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(data);
}
