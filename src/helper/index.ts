import { Disposition } from "@/types";

export const generateTileId = (): number => {
  return Math.floor(100000 + Math.random() * 900000);
}

export const dispositions: Disposition[] = [
  { name: 'Select Disposition', className: '', exclude: true, count: 0 },
  { name: 'Priority Assets', className: 'priority', count: 0 },
  { name: 'Reconnaissance', className: 'recon', count: 0 },
  { name: 'Take and Hold', className: 'take-and-hold', count: 0 },
  { name: 'Purge the Foe', className: 'purge', count: 0 },
  { name: 'Disruption', className: 'disruption', count: 0 }
];

export const factionData: string[] = [
  "Select a Faction",
  "Adeptus Astartes",
  "Adeptus Custodes",
  "Adeptus Mechanicus",
  "Astra Militarum",
  "Adepta Sororitas",
  "Imperial Knights",
  "Imperial Agents",
  "Grey Knights",
  "Deathwatch",
  "Chaos Space Marines",
  "Death Guard",
  "Thousand Sons",
  "World Eaters",
  "Chaos Daemons",
  "Chaos Knights",
  "Aeldari",
  "Drukhari",
  "Necrons",
  "Orks",
  "T'au Empire",
  "Tyranids",
  "Genestealer Cults",
  "Leagues of Votann"
];
