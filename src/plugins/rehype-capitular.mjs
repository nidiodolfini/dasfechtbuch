// Envolve a primeira letra do primeiro parágrafo de cada fólio em
// <span class="capitular">, para o CSS trocar pela imagem ou pela letra gótica.
// A letra continua no texto: leitor de tela e buscador leem a palavra inteira.

function primeiroTexto(no) {
  for (let i = 0; i < (no.children?.length ?? 0); i++) {
    const filho = no.children[i];
    if (filho.type === 'text' && filho.value.trim() !== '') {
      return { pai: no, indice: i, texto: filho };
    }
    if (filho.type === 'element') {
      const achado = primeiroTexto(filho);
      if (achado) return achado;
    }
  }
  return null;
}

export function rehypeCapitular() {
  return (arvore, arquivo) => {
    const paragrafo = arvore.children.find(
      (no) => no.type === 'element' && no.tagName === 'p',
    );
    if (!paragrafo) return;

    const alvo = primeiroTexto(paragrafo);
    if (!alvo) return;

    // Pula aspas ou travessão de abertura e pega a primeira letra ou número.
    const partes = alvo.texto.value.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}])([\s\S]*)$/u);
    if (!partes) return;
    const [, antes, letra, resto] = partes;

    const novos = [];
    if (antes) novos.push({ type: 'text', value: antes });
    novos.push({
      type: 'element',
      tagName: 'span',
      properties: { className: ['capitular'] },
      children: [{ type: 'text', value: letra }],
    });
    if (resto) novos.push({ type: 'text', value: resto });
    alvo.pai.children.splice(alvo.indice, 1, ...novos);

    const classes = paragrafo.properties?.className ?? [];
    paragrafo.properties = { ...paragrafo.properties, className: [...classes, 'abertura'] };

    // Disponível na página como remarkPluginFrontmatter.capitularLetra
    if (arquivo.data.astro?.frontmatter) {
      arquivo.data.astro.frontmatter.capitularLetra = letra;
    }
  };
}
