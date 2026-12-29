// Cria um fólio novo em português: npm run novo "Título do fólio"
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PASTA = 'src/content/folios';

/** "As Quatro Guardas: Ação!" -> "as-quatro-guardas-acao" */
const slug = (texto) =>
  texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
assert.equal(slug('As Quatro Guardas: Ação!'), 'as-quatro-guardas-acao');

const titulo = process.argv.slice(2).join(' ').trim();
const endereco = slug(titulo);
if (!endereco) {
  console.error('Uso: npm run novo "Título do fólio"');
  process.exit(1);
}

const arquivo = join(PASTA, 'pt-br', `${endereco}.md`);
if (existsSync(arquivo)) {
  console.error(`Já existe: ${arquivo}`);
  process.exit(1);
}

// O número seguinte é o maior `folio:` de qualquer língua, mais um.
const numeros = readdirSync(PASTA, { recursive: true })
  .filter((nome) => nome.endsWith('.md'))
  .map((nome) => Number(readFileSync(join(PASTA, nome), 'utf8').match(/^folio:\s*(\d+)/m)?.[1] ?? 0));
const folio = Math.max(0, ...numeros) + 1;

// 'sv-SE' escreve a data como AAAA-MM-DD no fuso local (toISOString usaria UTC e viraria o dia à noite).
const hoje = new Date().toLocaleDateString('sv-SE');

writeFileSync(
  arquivo,
  `---
titulo: ${JSON.stringify(titulo)}
resumo: "" # uma ou duas frases para a listagem e o Google
folio: ${folio}
categoria: diario # diario | licoes | equipamento | fontes
data: ${hoje}
rascunho: true # troque para false para publicar
---

Escreva aqui. A primeira letra vira a capitular.
`,
);
console.log(`Fólio ${folio} criado: ${arquivo}`);
