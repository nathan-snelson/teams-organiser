export type Disposition = {
  name: string;
  className: string;
  exclude?: boolean;
  count: number;
}

export type TileData = {
  id: number;
  playerName?: string;
  disposition: Disposition;
  factions: Faction[]
}

export type TeamData = {
  id: number;
  name: string;
  players: number;
  tiles: TileData[];
}

export type Faction = {
  name: string;
  factionIcon: string;
};
