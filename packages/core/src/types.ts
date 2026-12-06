export type Platform = 'youtube' | 'instagram' | 'facebook' | 'tiktok' | 'bilibili';

export type IdeaStatus = 'queued' | 'scripting' | 'rendering' | 'ready' | 'published' | 'failed';

export interface Idea {
  id: string;
  theme: string;
  genre?: string | null;
  tone?: string | null;
  seriesId?: string | null;
  status: IdeaStatus;
  createdAt: Date;
}

export interface Character {
  id: string;
  name: string;
  description: string;
  traits: string[];
  visualPrompt: string;
}

export interface Series {
  id: string;
  title: string;
  genre: string;
  tone: string;
  characters: Character[];
  synopsis: string;
}

export type EpisodeStatus = 'draft' | 'rendering' | 'ready' | 'published' | 'failed';

export interface Episode {
  id: string;
  seriesId: string;
  number: number;
  title: string;
  script: string;
  hook: string;
  cliffhanger: string;
  durationSeconds: number;
  status: EpisodeStatus;
  videoPath?: string | null;
}

export type PublishStatus = 'pending' | 'published' | 'failed';

export interface PublishJob {
  id: string;
  episodeId: string;
  platform: Platform;
  accountItem: string;
  status: PublishStatus;
  externalId?: string | null;
  externalUrl?: string | null;
}

export interface Metric {
  id: string;
  publishId: string;
  views: number;
  likes: number;
  comments: number;
  retentionPct?: number | null;
  linkClicks: number;
  collectedAt: Date;
}

export interface ApiCost {
  id: string;
  provider: string;
  service: string;
  amountBrlCents: number;
  episodeId?: string | null;
}

export interface Revenue {
  id: string;
  source: string;
  amountBrlCents: number;
  utmCampaign?: string | null;
}
