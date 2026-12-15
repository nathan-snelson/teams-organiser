'use client'

import TopBar from "../topBar/topBar";
import styles from './controls.module.css';
import { TeamData, TileData } from "@/types";
import { dispositions } from "@/helper";
import { useEffect, useState } from "react";

type ControlsProps = {
  tiles: TileData[];
  playerLimit: number;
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

export default function Controls({ tiles, playerLimit, setPlayerLimitAction, allowDoubling, setTeamNameAction, saveTeamAction, importTeamAction, teamName, storedTeamData, storedTeamDataAction, removeTeamAction, clearTeamAction }: ControlsProps) {
  const [openSavedTeamModal, setOpenSavedTeamModal] = useState(false);
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const maxDispositionCount = allowDoubling ? 2 : 1;
  const dispositionsWithCounts = dispositions.map((disposition) => ({
    ...disposition,
    count: tiles.filter(
      (tile) => tile.disposition?.name === disposition.name
    ).length,
  }));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const teamSize: number[] = [4, 5, 6, 8];

  const remainingDispositions = dispositionsWithCounts.filter(
    (disposition) =>
      !disposition.exclude &&
      disposition.count < maxDispositionCount
  );

  const handleTeamRemoved = (id: number) => {
    removeTeamAction(id);
    if (storedTeamData.length === 1) {
      setOpenSavedTeamModal(false);
    }
  }

  const handleTeamCleared = () => {
    clearTeamAction();
    setOpenConfirmModal(false);
  }

  const handleOpenSavedTeamModal = () => {
    setOpenSavedTeamModal(true);
    setMobileMenuOpen(false);
  }

  const handleOpenConfirmModal = () => {
    setOpenConfirmModal(true)
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    const storedTeams = localStorage.getItem("teams-data");
    if (storedTeams) {
      storedTeamDataAction(JSON.parse(storedTeams))
    }
  }, [storedTeamDataAction])

  return (
  <>
    {/* Mobile header */}
    <div className={styles["mobile-header"]}>
      <button
        className={styles["menu-button"]}
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open menu"
      >
        ☰
      </button>

      <div className={styles["mobile-logo"]}>
        <TopBar />
      </div>
    </div>

    {/* Sidebar backdrop */}
    {mobileMenuOpen && (
      <div
        className={styles["mobile-backdrop"]}
        onClick={() => setMobileMenuOpen(false)}
      />
    )}

    {/* Sidebar */}
    <div
      className={`${styles.controls} ${
        mobileMenuOpen ? styles["mobile-open"] : ""
      }`}
    >
      <button
        className={styles["mobile-close"]}
        onClick={() => setMobileMenuOpen(false)}
        aria-label="Close menu"
      >
        &times;
      </button>

      <div className={styles["control-bar"]}>
        <TopBar />
      </div>

      <div className={styles.header}>
        <div className={styles["input-container"]}>
          <label htmlFor="team-name">Team Name</label>
          <input
            id="team-name"
            type="text"
            value={teamName}
            onChange={(e) => setTeamNameAction(e.target.value)}
          />
        </div>

        <div className={styles["input-container"]}>
          <label htmlFor="team-size">Number of Players</label>
          <select
            id="team-size"
            value={playerLimit}
            onChange={(e) => setPlayerLimitAction(Number(e.target.value))}
          >
            {teamSize.map((size) => (
              <option key={`${size}-option`} value={size}>
                { size }
              </option>
            ))}
          </select>
        </div>

        <hr className={styles.divider} />

        <div className={styles["list-title"]}>
          <span>Key</span>
          <ul id="disposition-key" className={styles["disposition-list"]}>
            {dispositions.map(
              (disposition) =>
                !disposition.exclude && (
                  <li key={disposition.name}>
                    <div
                      className={`${styles["disposition-indicator"]} ${styles[disposition.className]}`}
                    />
                    <span>{disposition.name}</span>
                  </li>
                ),
            )}
          </ul>
        </div>

        <div className={styles["list-title"]}>
          <span>Remaining Dispositions</span>
          {remainingDispositions.length > 1 ? (
            <ul
              id="remaining-disposition-list"
              className={styles["disposition-list"]}
            >
              {remainingDispositions.map(
                (disposition) =>
                  !disposition.exclude && (
                    <li key={"remaining-" + disposition.name}>
                      <div
                        className={`${styles["disposition-indicator"]} ${styles[disposition.className]}`}
                      />
                      <span>{disposition.name}</span>
                      {allowDoubling && <span>({disposition.count} / 2)</span>}
                    </li>
                  ),
              )}
            </ul>
          ) : (
            <span>All dispositions used!</span>
          )}
        </div>

        <hr className={styles.divider} />

        <div className={styles["button-container"]}>
          <button
            className={`${styles["action-button"]} ${styles.primary}`}
            onClick={saveTeamAction}
          >
            Save
          </button>

          <button
            className={`${styles["action-button"]} ${styles.secondary}`}
            disabled={!storedTeamData.length}
            onClick={() => handleOpenSavedTeamModal()}
          >
            Saved Teams
          </button>

          <button
            className={`${styles["action-button"]} ${styles.danger}`}
            onClick={() => handleOpenConfirmModal()}
          >
            Clear
          </button>
        </div>
      </div>

      {openSavedTeamModal && (
        <div className={styles.backdrop} onClick={() => setOpenSavedTeamModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles["close-button"]}
              onClick={() => setOpenSavedTeamModal(false)}
            >
              &times;
            </button>

            <h3>Stored Teams</h3>

            <ul className={styles["saved-teams-list"]}>
              {storedTeamData.map((team) => (
                <li key={team.id}>
                  <span>{team.name}</span>

                  <div>
                    <button
                      className={`${styles["action-button"]} ${styles["primary"]}`}
                      onClick={() => importTeamAction(team)}
                    >
                      Import
                    </button>

                    <button
                      className={`${styles["action-button"]} ${styles["secondary"]}`}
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
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>Are you sure you want to clear the team?</h3>

            <div className={styles["modal-button-container"]}>
              <button
                className={`${styles["action-button"]} ${styles.danger}`}
                onClick={() => handleTeamCleared()}
              >
                Yes
              </button>

              <button
                className={`${styles["action-button"]} ${styles.secondary}`}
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
