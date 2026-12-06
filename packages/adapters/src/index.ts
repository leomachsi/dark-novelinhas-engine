import type { Platform } from '@dark-novelinhas/core';
import type { SocialAdapter } from './SocialAdapter.js';
import { YouTubeAdapter } from './youtube.js';
import { InstagramAdapter } from './instagram.js';
import { FacebookAdapter } from './facebook.js';
import { TikTokAdapter } from './tiktok.js';
import { BilibiliAdapter } from './bilibili.js';

export * from './SocialAdapter.js';
export { YouTubeAdapter } from './youtube.js';
export { InstagramAdapter } from './instagram.js';
export { FacebookAdapter } from './facebook.js';
export { TikTokAdapter } from './tiktok.js';
export { BilibiliAdapter } from './bilibili.js';

// Registro central de adapters. Adicionar uma plataforma nova = implementar
// SocialAdapter e registrar aqui. Nada no worker ou na api precisa mudar.
export const ADAPTERS: Record<Platform, SocialAdapter> = {
  youtube: new YouTubeAdapter(),
  instagram: new InstagramAdapter(),
  facebook: new FacebookAdapter(),
  tiktok: new TikTokAdapter(),
  bilibili: new BilibiliAdapter(),
};

export function getAdapter(platform: Platform): SocialAdapter {
  return ADAPTERS[platform];
}
