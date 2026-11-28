# 🎬 Cinerick

Meus filmes, séries, animações e personagens favoritos em rankings pessoais, do último colocado até o primeiro lugar.

🎥 [cinerickonline.netlify.app](https://cinerickonline.netlify.app/)

Faz parte da família de sites pessoais com rankings dos meus favoritos:

- 🚗 [Garagerick](https://garagerick.vercel.app/): carros e motos
- 🍳 [Cozinherick](https://cozinherick.vercel.app/): pratos
- 💼 [Portfólio](https://ericksilva.site/)

---

## O que tem no site

- **12 rankings em contagem regressiva** (Top 50 filmes, filmes de heróis, clássicos, recentes, séries, animações, Marvel, DC, anti-heróis, vilões, heróis subestimados e equipes).
- **Slides em tela cheia**: abertura, do último colocado até o 2º, uma tela de suspense e só então o nº 1. Nada antecipa as próximas posições.
- **Navegação** pelos botões, pelas setas do teclado ou deslizando no celular. Cada posição tem endereço próprio (ex.: `/marvel#posicao-3`).
- **Trailer em janela**, sem sair do site.
- **Layout que se adapta à tela**: no computador o slide ocupa exatamente a altura da janela; no celular e no tablet em pé, a imagem fica em cima e o texto embaixo, com os controles fixos no rodapé.
- **A família Rick**: links para o Garagerick, o Cozinherick e o portfólio.

## Tecnologias

- [Astro](https://astro.build/) gerando HTML estático (sem framework no navegador)
- CSS puro com variáveis, grid, `color-mix()` e `@view-transition`
- TypeScript nos poucos scripts de interação (menu, slides e trailer)
- Imagens otimizadas automaticamente pelo Astro (WebP em vários tamanhos, com carregamento sob demanda)
- Fontes Michroma (no estilo Eurostile Extended) e Sora, servidas pelo próprio site (Fontsource)

## Como rodar

Precisa do Node.js 22.23 ou mais recente.

```bash
npm install
npm run dev       # abre em http://localhost:4321
npm run build     # gera o site final na pasta dist/
npm run preview   # serve a pasta dist/ para conferir
```

## Como adicionar ou reordenar itens

Todo o conteúdo fica em `src/data/rankings/`, um arquivo JSON por ranking. Não é preciso mexer em HTML.

1. Coloque a imagem em `src/assets/img/` (de preferência paisagem, 16:9, até 2000 px de largura).
2. Abra o JSON do ranking e adicione um item:

```json
{
  "rank": 51,
  "slug": "nome-do-filme",
  "title": "Nome do Filme",
  "image": "nome-do-filme.jpg",
  "year": 2026,
  "duration": "2h 10 min",
  "genres": ["Ação", "Aventura"],
  "rating": "14+",
  "text": "Por que esse filme é importante para mim.",
  "trailer": "https://www.youtube.com/watch?v=XXXXXXXXXXX"
}
```

Para personagens e equipes, use `tags` (lista de características), `badge` (ex.: "Nível Ômega") e `moreUrl` (link da Wikipédia) no lugar de ano, duração e gênero.

3. Para mudar a posição de alguém, troque só o número em `rank`. A ordem dos slides e a numeração se ajustam sozinhas.

## Estrutura

```
src/
├── data/rankings/     → um JSON por ranking (o conteúdo do site)
├── assets/img/        → imagens originais (o Astro gera as versões otimizadas)
├── components/        → Header, Footer, Slideshow, Salas, Familia, Icon
├── layouts/Base.astro → <head>, SEO, Open Graph e estrutura comum
├── pages/
│   ├── index.astro            → home (Top 50 filmes)
│   └── [cat].astro            → página de cada ranking (marvel.html, dc.html...)
├── lib/data.ts        → leitura dos dados e funções auxiliares
└── styles/global.css  → paleta, tipografia e estilos globais
```

Cada ranking tem `cover` (imagem do card da sala) e `introImage` (fundo do slide de abertura).

Os endereços antigos (`marvel.html`, `series.html` etc.) continuam funcionando.

## Deploy

O `netlify.toml` já configura tudo: comando `npm run build`, pasta `dist` e Node 22.

---

**Erick Silva**, desenvolvedor full-stack, Diadema (SP)
[Portfólio](https://ericksilva.site/) · [LinkedIn](https://www.linkedin.com/in/ericklarssen/) · [GitHub](https://github.com/ErickLarssen/)

As imagens pertencem aos respectivos estúdios e detentores de direitos. Projeto pessoal, sem fins comerciais.
