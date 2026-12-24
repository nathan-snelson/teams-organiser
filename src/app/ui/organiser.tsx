'use client'

import { useState, useCallback } from "react";
import Tile from "./tile/tile";
import TileSkeleton from "./tile/tileSkeleton";
import Controls from "./controls/controls";
import styles from './organiser.module.css';
import { TileData, TeamData, Faction } from "@/types";
import { generateTileId, dispositions } from "@/helper";

export default function Organiser() {
  const [tiles, setTiles] = useState<TileData[]>([
    { id: 1, disposition: dispositions[0], factions: [] },
  ]);
  const [playerLimit, setPlayerLimit] = useState(5);
  const playerLimitReached = tiles.length >= playerLimit;
  const [allowDoubling, setAllowDoubling] = useState(false);
  const [teamName, setTeamName] = useState("Team A");
  const [storedTeamData, setStoredTeamData] = useState<TeamData[]>([]);

  const storedTeamDataAction = useCallback((data: TeamData[]) => {
    setStoredTeamData(data);
  }, []);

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
    const updatedTeamData = [...storedTeamData, {
      id: generateTileId(),
      name: teamName,
      tiles: tiles,
      players: playerLimit
    }];
    setStoredTeamData(updatedTeamData);
    localStorage.setItem("teams-data", JSON.stringify(updatedTeamData));
  }

  const removeTeam = (id: number) => {
    const updatedTeams = storedTeamData.filter(
      (team) => team.id !== id
    );

    setStoredTeamData(updatedTeams);
    localStorage.setItem("teams-data", JSON.stringify(updatedTeams));
  };

  const importTeam = (data: TeamData) => {
    setTeamName(data.name);
    setPlayerLimit(data.players);
    setAllowDoubling(data.players > 5);
    setTiles(
      data.tiles.map((tile) => ({
        ...tile,
        id: generateTileId(),
      }))
    );
  }

  const addNewTile = () => {
    setTiles((currentTiles) => {
      return [
        ...currentTiles,
        { id: generateTileId(), disposition: dispositions[0], factions: [] }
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

  const addFaction = (tileId: number, newFaction: Faction) => {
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

  const removeFaction = (tileId: number, oldFaction: Faction) => {
    setTiles((currentTiles) =>
      currentTiles.map((tile) =>
        tile.id === tileId
          ? {
            ...tile,
              factions: tile.factions.filter(
              (currentFaction) => currentFaction.name !== oldFaction.name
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

  const clearTeamAction = () => {
    setTiles([
      { id: generateTileId(), disposition: dispositions[0], factions: [] },
    ]);
    setPlayerLimit(5);
    setAllowDoubling(false);
    setTeamName("Team A");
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
          playerLimit={playerLimit}
          setPlayerLimitAction={updatePlayerLimit}
          teamName={teamName}
          storedTeamData={storedTeamData}
          storedTeamDataAction={storedTeamDataAction}
          setTeamNameAction={(name: string) => setTeamName(name)}
          saveTeamAction={() => saveTeam()}
          importTeamAction={(data: TeamData) => importTeam(data)}
          removeTeamAction={(id: number) => removeTeam(id)}
          clearTeamAction={clearTeamAction}
        />
      </div>
    </>
    );
}
