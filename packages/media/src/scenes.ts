import type { Character, Episode } from '@dark-novelinhas/core';

export interface Scene {
  index: number;
  description: string;
  visualPrompt: string;
  durationSeconds: number;
}

// Seleção/geração de cenas visuais consistentes com os personagens da série.
// TODO (Etapa 2): implementar — prompts visuais reutilizando Character.visualPrompt
// para manter consistência entre episódios; fonte de imagens/vídeo configurável.
export interface SceneProvider {
  buildScenes(episode: Episode, characters: Character[]): Promise<Scene[]>;
}

export class StubSceneProvider implements SceneProvider {
  async buildScenes(episode: Episode, _characters: Character[]): Promise<Scene[]> {
    void episode;
    throw new Error('TODO (Etapa 2): implementar StubSceneProvider.buildScenes()');
  }
}
