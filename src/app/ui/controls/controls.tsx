'use client'

import TopBar from "../topBar/topBar";
import styles from './controls.module.css';
import { TeamData, TileData } from "@/types";
import { dispositions } from "@/helper";
import { useEffect, useState } from "react";

type ControlsProps = {
  tiles: TileData[];
  setPlayerLimitAction: (limit: number) => void;
  allowDoubling: boolean;
  teamName: string;
  storedTeamData: TeamData[];
  storedTeamDataAction: (data: TeamData[]) => void;
  setTeamNameAction: (name: string) => void;
  saveTeamAction: () => void;
  importTeamAction: (data: TeamData) => void;
  removeTeamAction: (id: number) => void;
  clearTeamAction: () => void;
}

export default function Controls({ tiles, setPlayerLimitAction, allowDoubling, setTeamNameAction, saveTeamAction, importTeamAction, teamName, storedTeamData, storedTeamDataAction, removeTeamAction, clearTeamAction }: ControlsProps) {
  const [openModal, setOpenModal] = useState(false);
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const maxDispositionCount = allowDoubling ? 2 : 1;
  const dispositionsWithCounts = dispositions.map((disposition) => ({
    ...disposition,
    count: tiles.filter(
      (tile) => tile.disposition?.name === disposition.name
    ).length,
  }));

  const remainingDispositions = dispositionsWithCounts.filter(
    (disposition) =>
      !disposition.exclude &&
      disposition.count < maxDispositionCount
  );

  const handleTeamRemoved = (id: number) => {
    removeTeamAction(id);
    if (storedTeamData.length === 1) {
      setOpenModal(false);
    }
  }

  const handleTeamCleared = () => {
    clearTeamAction();
    setOpenConfirmModal(false);
  }

  useEffect(() => {
    const storedTeams = localStorage.getItem("teams-data");
    if (storedTeams) {
      storedTeamDataAction(JSON.parse(storedTeams))
    }
  }, [storedTeamDataAction])

  return (
    <>
      <div className={styles.controls}>
        <div className={styles['control-bar']}>
          <TopBar></TopBar>
        </div>

        <div className={styles.header}>
          <div className={styles['input-container']}>
            <label htmlFor="team-name">Team Name</label>
            <input id="team-name" type="text" value={teamName} onChange={(e) => setTeamNameAction(e.target.value)} />
          </div>

          <div className={styles['input-container']}>
            <label htmlFor="team-size">Number of Players</label>
            <input id="team-size" type="number" placeholder="5" onChange={(e) => setPlayerLimitAction(Number(e.target.value))} />
          </div>

          <hr className={styles.divider} />

          <div className={styles['list-title']}>
            <span>Key</span>
            <ul id="disposition-key" className={styles['disposition-list']}>
              {dispositions.map((disposition) => (
                !disposition.exclude && (
                  <li
                    key={disposition.name}
                  >
                    <div
                        className={`${styles['disposition-indicator']} ${styles[disposition.className]}`}
                    />
                    <span>{disposition.name}</span>
                  </li>
                )
              ))}
            </ul>
          </div>

          <div className={styles['list-title']}>
            <span>Remaining Dispositions</span>
            {
              remainingDispositions.length > 1 ? (
                <ul id="remaining-disposition-list" className={styles['disposition-list']}>
                  {remainingDispositions.map((disposition) => (
                    !disposition.exclude && (
                      <li
                        key={'remaining-' + disposition.name}
                      >
                        <div
                            className={`${styles['disposition-indicator']} ${styles[disposition.className]}`}
                        />
                        <span>{disposition.name}</span>
                        {
                          allowDoubling && (
                            <span>({ disposition.count } / 2)</span>
                          )
                        }
                      </li>
                    )
                  ))}
                </ul>
              ) : (
                <span>All dispositions used!</span>
              )
            }
          </div>

          <hr className={styles.divider} />

          <div className={styles['button-container']}>
            <button
              className={`${styles['action-button']} ${styles.primary}`}
              onClick={saveTeamAction}
            >
              Save
            </button>

            <button
              className={`${styles['action-button']} ${styles.secondary}`}
              disabled={!storedTeamData.length}
              onClick={() => setOpenModal(true)}
            >
              Saved Teams
            </button>

            <button
              className={`${styles['action-button']} ${styles.danger}`}
              onClick={() => setOpenConfirmModal(true)}
            >
              Clear
            </button>
          </div>
        </div>

        {openModal && (
          <div
            className={styles.backdrop}
            onClick={() => setOpenModal(false)}
          >
            <div
              className={styles.modal}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles['close-button']}
                onClick={() => setOpenModal(false)}
              >
                &times;
              </button>

              <h3>Stored Teams</h3>

              <ul className={styles['saved-teams-list']}>
                {storedTeamData.map((team) => (
                  <li key={team.id}>
                    <span>{team.name}</span>

                    <div>
                      <button
                        className={`${styles['action-button']} ${styles['primary']}`}
                        onClick={() => importTeamAction(team)}
                      >
                        Import
                      </button>

                      <button
                        className={`${styles['action-button']} ${styles['secondary']}`}
                        onClick={() => handleTeamRemoved(team.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {openConfirmModal && (
          <div
            className={styles.backdrop}
            onClick={() => setOpenConfirmModal(false)}
          >
            <div
              className={styles.modal}
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Are you sure you want to clear the team?</h3>

              <div className={styles['modal-button-container']}>
                <button
                  className={`${styles['action-button']} ${styles.danger}`}
                  onClick={() => handleTeamCleared()}
                >
                  Yes
                </button>

                <button
                  className={`${styles['action-button']} ${styles.secondary}`}
                  onClick={() => setOpenConfirmModal(false)}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
    );
}
