import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

// Todas as imagens de src/assets/capitulares, inclusive subpastas.
const arquivos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/capitulares/**/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true },
);

const RAIZ = '/src/assets/capitulares/';

function procurar(nome: string): ImageMetadata | undefined {
  for (const [caminho, modulo] of Object.entries(arquivos)) {
    const semExtensao = caminho.slice(RAIZ.length).replace(/\.[^.]+$/, '');
    if (semExtensao === nome) return modulo.default;
  }
  return undefined;
}

/** "Á" -> "a", "Ç" -> "c": o alfabeto base usa nomes sem acento. */
function letraBase(letra: string): string {
  return letra.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/**
 * Decide a imagem da capitular de um fólio, nesta ordem:
 * 1. o campo `capitular` do fólio (arquivo em src/assets/capitulares);
 * 2. a letra no alfabeto base (src/assets/capitulares/alfabeto/<letra>);
 * 3. nenhuma imagem: o CSS desenha a letra em gótica.
 */
export async function capitularDe(
  nome: string | undefined,
  letra: string | undefined,
  origem: string,
): Promise<string | null> {
  let imagem: ImageMetadata | undefined;

  if (nome) {
    imagem = procurar(nome);
    if (!imagem) {
      throw new Error(
        `Capitular "${nome}" não encontrada em src/assets/capitulares (fólio ${origem}).`,
      );
    }
  } else if (letra) {
    imagem = procurar(`alfabeto/${letraBase(letra)}`);
  }

  if (!imagem) return null;
  if (imagem.format === 'svg') return imagem.src;

  const otimizada = await getImage({
    src: imagem,
    width: Math.min(480, imagem.width),
    format: 'webp',
  });
  return otimizada.src;
}
