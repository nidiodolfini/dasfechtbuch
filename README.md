# Das Fechtbuch

Site e blog de esgrima histórica, em português e inglês. Feito em [Astro](https://astro.build), publicado como site estático na Cloudflare (Workers Static Assets).

## Rodar no computador

Precisa do Node 22 ou mais novo.

```sh
npm install
npm run dev       # http://localhost:4321, mostra também os rascunhos
npm run build     # gera o site em dist/
npm run preview   # serve o que foi gerado
```

## Onde fica cada coisa

| Caminho | O que é |
| --- | --- |
| `src/content/folios/pt-br/` e `en/` | Os fólios, um arquivo Markdown por post e por língua |
| `src/assets/capitulares/` | As capitulares pintadas |
| `src/assets/capitulares/alfabeto/` | O alfabeto base: `a.png`, `b.png`, ... |
| `src/assets/folios/` | Imagens de abertura dos fólios |
| `src/assets/brasao.png` | O brasão |
| `src/assets/mestre.png` | A iluminura do Mestre do Pátio (ainda não existe; ao salvar, aparece no início) |
| `src/i18n/ui.ts` | Todos os textos fixos, nas duas línguas |
| `src/data/glossario.ts` | Os termos da faixa do glossário |
| `src/config.ts` | Línguas, domínios oficiais e redes sociais |
| `src/styles/global.css` | Cores, letras e todo o visual |

## Publicar um fólio

```sh
npm run novo "Meu primeiro treino"   # cria src/content/folios/pt-br/meu-primeiro-treino.md
npm run dev                          # escreva e veja em http://localhost:4321
```

Quando estiver pronto, troque `rascunho: true` por `rascunho: false` e envie:

```sh
git add .
git commit -m "fólio: meu primeiro treino"
git push
```

Cerca de um minuto depois do push o texto está no ar.

## O formato do fólio

`npm run novo` cria o arquivo com o cabeçalho preenchido. À mão: crie um arquivo em `src/content/folios/pt-br/`. O nome do arquivo vira o endereço: `as-quatro-guardas.md` fica em `/pt-br/folios/as-quatro-guardas/`.

```md
---
titulo: As quatro guardas de Liechtenauer
resumo: Uma ou duas frases que aparecem na listagem e no Google.
folio: 2
categoria: licoes        # diario | licoes | equipamento | fontes
data: 2026-12-29
capitular: o-mestre      # opcional
ilustracao: guardas      # opcional, arquivo em src/assets/folios
ilustracaoAlt: O Mestre nas quatro guardas
fontes:
  - Os versos de Johannes Liechtenauer (século XIV).
rascunho: false
---

O texto começa aqui. A primeira letra vira a capitular.
```

- **Tradução:** o fólio em inglês vai em `src/content/folios/en/`, com o nome em inglês e o **mesmo número** em `folio`. É o número que liga as duas versões (botão de idioma, "Read it in English" e `hreflang`).
- **Rascunho:** com `rascunho: true` o fólio aparece no `npm run dev` e fica fora do site publicado.
- **Lista de termos:** para o formato "termo à esquerda, explicação à direita", use `<dl>`, `<dt>` e `<dd>` no Markdown, como em `as-quatro-guardas-de-liechtenauer.md`.

## A capitular

A primeira letra do primeiro parágrafo de cada fólio vira a capitular. O site decide o que mostrar nesta ordem:

1. **Campo `capitular` do fólio.** Nome de um arquivo em `src/assets/capitulares/`, sem extensão. Para a letra pintada só para aquele fólio.
2. **Alfabeto base.** Sem o campo, o site procura a letra em `src/assets/capitulares/alfabeto/` (`o.png` para "O"; "Á" usa `a.png`).
3. **Letra gótica.** Sem imagem nenhuma, a letra é desenhada em gótica laranja.

Detalhes:

- A capitular é **por língua**: o texto em português pode começar com "O" e o inglês com "M". Cada arquivo escolhe a sua.
- A imagem deve ser **quadrada**, de preferência PNG com uns 600 px de lado. O build converte para WebP.
- A letra de verdade continua no texto, invisível sob a imagem. Leitor de tela e Google leem a palavra inteira.
- Se o nome em `capitular` não existir, o build para com um erro dizendo qual fólio.
- `exemplo-o.svg` é só um exemplo para mostrar o encaixe. Pode apagar.

## Como o site vai ao ar

O site é só a pasta `dist/`, servida como arquivos estáticos por um Worker da Cloudflare chamado `dasfechtbuch` (plano gratuito). `wrangler.jsonc` aponta para ela.

- **Publicação automática (Workers Builds):** o Worker está ligado a este repositório. Cada push na `main` roda `npm run build` e `npx wrangler deploy` na Cloudflare. Outros branches ganham uma URL de prévia.
- **Domínios:** `dasfechtbuch.com.br` e `dasfechtbuch.com`, no bloco `routes` de `wrangler.jsonc`. O DNS e o certificado são criados pela Cloudflare.
- **Raiz de cada domínio:** o mesmo site responde nos dois domínios, com `/pt-br/` e `/en/` em ambos. Uma **Redirect Rule** em cada zona (Rules > Redirect Rules) manda a raiz para a língua certa:

| Zona | Quando | Redireciona para | Código |
| --- | --- | --- | --- |
| `dasfechtbuch.com.br` | caminho igual a `/` | `https://dasfechtbuch.com.br/pt-br/` | 301 |
| `dasfechtbuch.com` | caminho igual a `/` | `https://dasfechtbuch.com/en/` | 301 |

Sem as regras o site também funciona: a página da raiz faz o mesmo encaminhamento no navegador e mostra os dois botões de idioma.

Para publicar direto do computador, sem Git: `npx wrangler login` e depois `npm run deploy`.

### Canonical e hreflang

Cada página declara como oficial o domínio da sua língua: português em `dasfechtbuch.com.br`, inglês em `dasfechtbuch.com`. Isso evita que o Google veja conteúdo duplicado. Os domínios ficam em `src/config.ts`.

## Sobre a CLI

O projeto usa o Wrangler, que é o que o guia do Astro da Cloudflare usa. A Cloudflare tem também a CLI `cf`, mais nova; `cf migrate --dry-run` mostra o que mudaria ao converter.
