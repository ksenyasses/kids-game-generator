// GameIR — центральный контракт. Заморозить в День 1.

export type GenreId = 'platformer' | 'runner' | 'topdown' | 'quest';

export type Vec2 = { x: number; y: number };

export type EntityType = 'block' | 'coin' | 'enemy' | 'hazard' | 'exit' | 'key' | 'door' | 'spawn';

export interface GameEntity {
  id: string;
  type: EntityType;
  x: number;
  y: number;
  w?: number;
  h?: number;
  kind?: string;
  score?: number;
  speed?: number;
  patrol?: [number, number];
  color?: string;
}

export type RuleCondition =
  | { type: 'coinsCollected'; count?: number }
  | { type: 'touchEntity'; entity: 'exit' | 'enemy' | 'hazard' }
  | { type: 'reachScene'; sceneId: string }
  | { type: 'fallOff' };

export interface GameRules {
  win: { all: RuleCondition[] } | { any: RuleCondition[] };
  lose: RuleCondition[];
  onLose: 'respawn' | 'gameover';
}

export interface GamePlan {
  version: 1;
  title: string;
  genre: GenreId;
  theme: string;
  hero: { name: string; shape: string; color: string };
  entities: GameEntity[];
  spawn: Vec2;
  rules: GameRules;
  hud: { score: boolean; lives: number; timer?: boolean };
  meta?: {
    authorNick?: string;
    prompt?: string;
    createdAt?: string;
  };
}
