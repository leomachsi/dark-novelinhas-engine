// SEO e monetização — funções reais (puras), sem dependência externa.
// Título, descrição, hashtags, comentário fixado e links com UTM.

export function buildTitle(hook: string, episodeNumber: number): string {
  return `${hook} | Ep. ${episodeNumber} #novelinha`;
}

export function buildDescription(seriesTitle: string, episodeTitle: string, ctaLinks: string[]): string {
  const links = ctaLinks.map((l) => `🔗 ${l}`).join('\n');
  return [
    episodeTitle,
    '',
    `Série: ${seriesTitle}`,
    'Novelinha curta todos os dias — siga para não perder o próximo episódio!',
    '',
    links,
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildHashtags(genre: string, extra: string[] = []): string[] {
  const base = ['#novelinha', '#historias', '#shorts', '#reels', '#drama'];
  const genreTag = `#${genre.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  return [...new Set([...base, genreTag, ...extra])];
}

/** Adiciona UTM de rastreamento a um link (origem = plataforma, campanha = série). */
export function withUtm(url: string, platform: string, campaign: string, content?: string): string {
  const u = new URL(url);
  u.searchParams.set('utm_source', platform);
  u.searchParams.set('utm_medium', 'social');
  u.searchParams.set('utm_campaign', campaign);
  if (content) u.searchParams.set('utm_content', content);
  return u.toString();
}

/** Texto do comentário fixado com CTA e links rastreados. */
export function buildPinnedComment(cta: string, links: { label: string; url: string }[]): string {
  const lines = links.map((l) => `${l.label}: ${l.url}`);
  return [`📌 ${cta}`, '', ...lines].join('\n');
}
