export type Disposition = {
  name: string;
  className: string;
  exclude?: boolean;
  count: number;
}

export type TileData = {
  id: number;
  playerName?: string;
  disposition: Disposition | null;
  factions: string[]
}

export type TeamData = {
  id: number;
  name: string;
  players: number;
  tiles: TileData[];
}
