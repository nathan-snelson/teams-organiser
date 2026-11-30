'use client'

import { useState } from "react";
import Tile from "./tile/tile";
import TileSkeleton from "./tile/tileSkeleton";
import Controls from "./controls/controls";
import styles from './organiser.module.css';
import { TileData, TeamData } from "@/types";
import { generateTileId, dispositions } from "@/helper";

export default function Organiser() {
  const [tiles, setTiles] = useState<TileData[]>([
    { id: generateTileId(), disposition: null, factions: [] },
  ]);
  const [playerLimit, setPlayerLimit] = useState(5);
  const playerLimitReached = tiles.length >= playerLimit;
  const [allowDoubling, setAllowDoubling] = useState(false);
  const [teamName, setTeamName] = useState("Team A");

  const setTileDisposition = (tileId: number, name: string) => {
    const disposition = dispositions.find(
      (disposition) => disposition.name === name
    );

    if (!disposition) return;

    setTiles((currentTiles) =>
      currentTiles.map((tile) =>
        tile.id === tileId
          ? { ...tile, disposition }
          : tile
      )
    );
  };

  const saveTeam = () => {
    const team: TeamData = {
      id: generateTileId(),
      name: teamName,
      tiles: tiles,
      players: playerLimit
    }
    console.log(team);
  }

  const importTeam = (data: TeamData) => {
    setTeamName(data.name);
    setPlayerLimit(data.players);
    setTiles(data.tiles);
  }

  const addNewTile = () => {
    setTiles((currentTiles) => {
      return [
        ...currentTiles,
        { id: generateTileId(), disposition: null, factions: [] }
      ]
    })
  }

  const removeTile = (id: number) => {
    setTiles((currentTiles) => {
      return currentTiles.filter(currentTile => currentTile.id !== id)
    });
  }

  const updatePlayerLimit = (limit: number) => {
    const doubling = limit > 5;
    setAllowDoubling(doubling);
    setPlayerLimit(limit);
  }

  const addFaction = (tileId: number, newFaction: string) => {
      setTiles((currentTiles) =>
        currentTiles.map((tile) =>
          tile.id === tileId
            ? {
              ...tile,
              factions: [...tile.factions, newFaction]
            }
          : tile
      )
    );
  }

  const removeFaction = (tileId: number, oldFaction: string) => {
    setTiles((currentTiles) =>
      currentTiles.map((tile) =>
        tile.id === tileId
          ? {
            ...tile,
              factions: tile.factions.filter(
              (currentFaction) => currentFaction !== oldFaction
            ),
          }
        : tile
      )
    )
  }

  const updateTilePlayerName = (tileId: number, playerName: string) => {
    setTiles((currentTiles) =>
      currentTiles.map((tile) =>
        tile.id === tileId
          ? {
            ...tile,
            playerName
          }
          :
          tile
      )
    )
  }

  return (
    <>
      <div className={styles.organiser}>
        <div className={styles.content}>
          {tiles.map((tile) => (
            <Tile
              key={tile.id}
              tileId={tile.id}
              selectedDisposition={tile.disposition}
              factions={tile.factions}
              playerName={tile.playerName ?? 'Player Name'}
              dispositionChangedAction={(name) =>
                setTileDisposition(tile.id, name)
              }
              removeTileAction={(id) =>
                removeTile(id)
              }
              addFactionAction={(tileId, newFaction) => addFaction(tileId, newFaction)}
              removeFactionAction={(tileId, oldFaction) => removeFaction(tileId, oldFaction)}
              setPlayerNameAction={(tileId, playerName) => updateTilePlayerName(tileId, playerName)}
            />
          ))}

          {!playerLimitReached && (
            <TileSkeleton addNewTileAction={addNewTile}/>
          )}
        </div>

        <Controls
          tiles={tiles}
          allowDoubling={allowDoubling}
          setPlayerLimitAction={updatePlayerLimit}
          teamName={teamName}
          setTeamNameAction={(name: string) => setTeamName(name)}
          saveTeamAction={() => saveTeam()}
          importTeamAction={(data: TeamData) => importTeam(data)}
        />
      </div>
    </>
    );
}
