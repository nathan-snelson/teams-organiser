'use client'

import { useState } from "react";
import { Disposition, Faction } from "@/types";
import styles from './tile.module.css';
import { dispositions, factionData, getFactionData } from "@/helper";
import Image from "next/image";

type TileProps = {
  dispositionChangedAction: (disposition: string) => void;
  selectedDisposition: Disposition;
  removeTileAction: (id: number) => void;
  tileId: number;
  factions: Faction[];
  playerName: string;
  addFactionAction: (tileId: number, faction: Faction) => void;
  removeFactionAction: (tileId: number, faction: Faction) => void;
  setPlayerNameAction: (tileId: number, playerName: string) => void;
};

export default function Tile({ dispositionChangedAction, selectedDisposition, removeTileAction, tileId, factions, addFactionAction, removeFactionAction, setPlayerNameAction, playerName }: TileProps) {
  const [editTitle, setEditTitle] = useState(false);
  const [editedPlayerName, setEditedPlayerName] = useState(playerName);
  const [selectedFaction, setSelectedFaction] = useState('Select a Faction');
  const allowNewFaction = factions.length <= 2;
  const id = tileId;

  const saveNewFaction = (factionName: string) => {
    if (factionName === 'Select a Faction') return;
    const faction = getFactionData(factionName);
    if (!faction) return;
    addFactionAction(id, faction);
    setSelectedFaction('Select a Faction');
  }

  const startEditing = () => {
    setEditTitle(true);
  };

  const savePlayerName = () => {
    setPlayerNameAction(tileId, editedPlayerName);
    setEditTitle(false);
  };

  return (
    <div className={styles.tile}>
      <div className={styles.title}>
        {
          editTitle ? (
            <>
              <input
                id={`player-name-input-${id}`}
                className={styles['header-input']}
                value={editedPlayerName}
                onChange={(e) => setEditedPlayerName(e.target.value)}
              />

              <button className={styles['save-button']} onClick={savePlayerName}>Save</button>
            </>
          ) : (
            <>
              <h2 onClick={startEditing}> { editedPlayerName } </h2>

              <button className={styles['close-button']} onClick={() => removeTileAction(id)}>&times;</button>
            </>
          )
        }
      </div>

      <div className={`${styles['indicator']} ${styles[selectedDisposition.className]}`} />

      <div className={styles.content}>
        <ul id={`faction-list-${id}`}>
          {factions.map((faction) => (
            <li key={faction.name}>
              <div className={styles['faction-details']}>
                <Image
                  src={faction.factionIcon}
                  alt={`${faction.name} logo`}
                  height={24}
                  width={24}
                />
                {faction.name}
              </div>
              <button className={styles['faction-remove-button']} onClick={() => removeFactionAction(id, faction)}>&times;</button>
            </li>
          ))}
          {
            allowNewFaction && (
              <li>
                <select
                  className={styles["faction-selector"]}
                  id={`faction-select-${id}`}
                  onChange={(e) => saveNewFaction(e.target.value)}
                  value={selectedFaction}
                >
                  <option value="Select a Faction" disabled>
                    Select a Faction
                  </option>
                  {
                    factionData.map((factionDataOption) => (
                      <option
                        key={`${factionDataOption.name}-option-${id}`}
                        value={factionDataOption.name}
                      >
                        {factionDataOption.name}
                      </option>
                    ))
                  }
                </select>
              </li>
            )
          }
        </ul>

        <hr className={styles.divider} />

        <select
          className={styles['disposition-select']}
          id={`disposition-select-${id}`}
          value={selectedDisposition?.name ?? ""}
          onChange={(e) => dispositionChangedAction(e.target.value)}
        >
          {dispositions.map((disposition) => (
            <option
              key={disposition.name}
              value={disposition.name}
            >
              {disposition.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
