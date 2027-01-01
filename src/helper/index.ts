import { Disposition, Faction } from "@/types";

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

export const factionData: Faction[] = [
  {
    name: "Adeptus Astartes",
    factionIcon: "/factions/adeptus-astartes.svg"
  },
  {
    name: "Adeptus Custodes",
    factionIcon: "/factions/adeptus-custodes.svg"
  },
  {
    name: "Adeptus Mechanicus",
    factionIcon: "/factions/adeptus-mechanicus.svg"
  },
  {
    name: "Astra Militarum",
    factionIcon: "/factions/astra-militarum.svg"
  },
  {
    name: "Adepta Sororitas",
    factionIcon: "/factions/adepta-sororitas.svg"
  },
  {
    name: "Imperial Knights",
    factionIcon: "/factions/imperial-knights.svg"
  },
  {
    name: "Imperial Agents",
    factionIcon: "/factions/imperial-agents.svg"
  },
  {
    name: "Grey Knights",
    factionIcon: "/factions/grey-knights.svg"
  },
  {
    name: "Deathwatch",
    factionIcon: "/factions/deathwatch.svg"
  },
  {
    name: "Chaos Space Marines",
    factionIcon: "/factions/chaos-space-marines.svg"
  },
  {
    name: "Death Guard",
    factionIcon: "/factions/death-guard.svg"
  },
  {
    name: "Emperors Children",
    factionIcon: "/factions/emperors-children.svg"
  },
  {
    name: "Thousand Sons",
    factionIcon: "/factions/thousand-sons.svg"
  },
  {
    name: "World Eaters",
    factionIcon: "/factions/world-eaters.svg"
  },
  {
    name: "Chaos Daemons",
    factionIcon: "/factions/chaos-daemons.svg"
  },
  {
    name: "Chaos Knights",
    factionIcon: "/factions/chaos-knights.svg"
  },
  {
    name: "Aeldari",
    factionIcon: "/factions/aeldari.svg"
  },
  {
    name: "Drukhari",
    factionIcon: "/factions/drukhari.svg"
  },
  {
    name: "Necrons",
    factionIcon: "/factions/necrons.svg"
  },
  {
    name: "Orks",
    factionIcon: "/factions/orks.svg"
  },
  {
    name: "T'au Empire",
    factionIcon: "/factions/tau-empire.svg"
  },
  {
    name: "Tyranids",
    factionIcon: "/factions/tyranids.svg"
  },
  {
    name: "Genestealer Cults",
    factionIcon: "/factions/genestealer-cults.svg"
  },
  {
    name: "Leagues of Votann",
    factionIcon: "/factions/leagues-of-votann.svg"
  }
];

export const getFactionData = (factionName: string): Faction | undefined => {
  return factionData.find((faction) => faction.name === factionName);
}
