import type { ImageMetadata } from 'astro';

export type Item = {
  rank: number;
  slug: string;
  title: string;
  image: string;
  text: string;
  // obras (filmes, séries, animações)
  year?: number | null;
  duration?: string | null;
  genres?: string[];
  rating?: string | null;
  // personagens e equipes
  tags?: string[];
  badge?: string | null;
  trailer?: string;
  moreUrl?: string;
};

export type Category = {
  slug: string;
  legacyFile: string;
  order: number;
  name: string;
  /** Título de abertura do slide inicial */
  headline: string;
  group: 'Filmes' | 'Séries e animações' | 'Personagens';
  kind: 'obra' | 'personagem';
  /** Imagem do card da sala */
  cover: string;
  /** Imagem de fundo do slide de abertura */
  introImage: string;
  intro: string;
  items: Item[];
};

const files = import.meta.glob<Category>('../data/rankings/*.json', { eager: true, import: 'default' });
export const categories: Category[] = Object.values(files).sort((a, b) => a.order - b.order);

const images = import.meta.glob<ImageMetadata>('../assets/img/*', { eager: true, import: 'default' });

export function img(file: string): ImageMetadata {
  const found = images[`../assets/img/${file}`];
  if (!found) throw new Error(`Imagem não encontrada em src/assets/img: ${file}`);
  return found;
}

export const HOME = 'filmes';

export function categoryUrl(cat: Category | string) {
  const slug = typeof cat === 'string' ? cat : cat.slug;
  return slug === HOME ? '/' : `/${slug}`;
}

export function getCategory(slug: string) {
  const c = categories.find((c) => c.slug === slug);
  if (!c) throw new Error(`Categoria não encontrada: ${slug}`);
  return c;
}

/** Itens em ordem de contagem regressiva: do último colocado até o #1 */
export function countdown(cat: Category) {
  return [...cat.items].sort((a, b) => b.rank - a.rank);
}

export function unitLabel(cat: Category, n: number) {
  const words: Record<string, [string, string]> = {
    filmes: ['filme', 'filmes'],
    'super-herois': ['filme', 'filmes'],
    nostalgia: ['filme', 'filmes'],
    recentes: ['filme', 'filmes'],
    series: ['série', 'séries'],
    animacoes: ['animação', 'animações'],
    viloes: ['vilão', 'vilões'],
    equipes: ['equipe', 'equipes'],
  };
  const [one, many] = words[cat.slug] ?? ['personagem', 'personagens'];
  return `${n} ${n === 1 ? one : many}`;
}

export function youtubeId(url?: string) {
  if (!url) return null;
  const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

/** Próxima categoria na ordem do menu (para o slide final) */
export function nextCategory(cat: Category) {
  const i = categories.findIndex((c) => c.slug === cat.slug);
  return categories[(i + 1) % categories.length];
}

export function excerpt(text: string, max = 155) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(' ', max)).replace(/[,;:.]$/, '') + '…';
}

export const groups = ['Filmes', 'Séries e animações', 'Personagens'] as const;
