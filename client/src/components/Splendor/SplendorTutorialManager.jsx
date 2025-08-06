import { useTutorial } from "../../context/TutorialContext";
import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { INNITIAL_GAME_STATE } from "./innitialSplendorGameState";
import PlayerSidePanels from "./PlayerSidePanels";
import LogsSidePanel from "./LogsSidePanel";
import GameOver from "./GameOver";
import NobleTileCard from "./NobleTileCard";
import DevCard from "./DevCard";
import Chip from "./Chip";
import ChipSelectDrawer from "./ChipSelectDrawer";
import DevCardBuyDrawer from "./DevCardBuyDrawer";
import NobleCardBuyDrawer from "./NobleCardBuyDrawer";
import ChipWithdrawDrawer from "./ChipWithdrawDrawer";
import { useGameContext } from "../../context/GameContext";

export default function SplendorTutorialManager() {
  /// Refs
  /// Refs
  const thirdrowDevCardsRef = useRef();
  const tokensRowRef = useRef();
  const chipSelectDrawerRef = useRef();
  /// Refs
  /// Refs
  const { steps, current, visible, start, next, prev, close } = useTutorial();
  const { gameState, setGameState } = useGameContext();
  const [chipDrawer, setChipDrawer] = useState({ open: false, color: null });
  const [devCardDrawer, setDevCardDrawer] = useState({
    open: false,
    devCard: null,
    reserved: false,
  });
  const [nobleCardDrawer, setNobleCardDrawer] = useState({
    open: false,
    nobleCard: null,
  });
  const playerId = "firstPlayerId";

  const innitialDemo = {
    turn: INNITIAL_GAME_STATE.turn,
    currentPhase: INNITIAL_GAME_STATE.currentPhase,
    players: INNITIAL_GAME_STATE.players,
    devCardsDeckLengths: INNITIAL_GAME_STATE.devCardsDeck.map(
      (deck) => deck.length
    ),
    devCardsVisible: INNITIAL_GAME_STATE.devCardsVisible,
    nobleTilesDeck: INNITIAL_GAME_STATE.nobleTilesDeck,
    chipQuantities: INNITIAL_GAME_STATE.chipQuantities,
    finalRound: INNITIAL_GAME_STATE.finalRound,
    logs: INNITIAL_GAME_STATE.logs,
  };

  const STEPS = [
    {
      text: "شروع آموزش بازی Splendor",
      refPos: thirdrowDevCardsRef,
      refHighlight: null,
      position: [0, 0],
      demo: innitialDemo,
    },
    {
      text: "در قسمت پایین چیپ های موجود در بازی را می‌بینید. تعداد هر چیپ داخل آن نوشته شده است.",
      refPos: tokensRowRef,
      refHighlight: tokensRowRef,
      position: [0, 0],
      demo: innitialDemo,
      allowInteract: true,
    },
    {
      text: "در قسمت پایین چیپ های موجود در بازی را می‌بینید. تعداد هر چیپ داخل آن نوشته شده است.",
      refPos: thirdrowDevCardsRef,
      refHighlight: chipSelectDrawerRef,
      position: [0, 0.05],
      demo: innitialDemo,
      allowInteract: false,
    },
    {
      text: "قسمت سوم",
      refPos: chipSelectDrawerRef,
      refHighlight: chipSelectDrawerRef,
      position: [0, 0],
      demo: innitialDemo,
      allowInteract: true,
    },
  ];

  // useEffect(() => {
  //   start(STEPS);
  // });
  // داده‌های demo مرحله فعلی
  const demo = STEPS[current] && STEPS[current].demo ? STEPS[current].demo : {};
  const {
    turn,
    currentPhase,
    players,
    devCardsDeckLengths,
    devCardsVisible,
    nobleTilesDeck,
    chipQuantities,
    finalRound,
    logs,
  } = demo;

  console.log(visible, steps, current);
  console.log("SplendorTutorialManager demo:", demo);
  console.log("gameState:", gameState);

  const myIndex = 0;
  const player = players[myIndex];
  const { prestigePoints } = player;

  return (
    <>
      <div className="flex-1 w-full bg-gray-900 flex flex-col items-center pt-4 pb-4 px-2">
        <button className="text-white" onClick={() => start(STEPS)}>
          شروع
        </button>
        <PlayerSidePanels
          turn={turn}
          myIndex={myIndex}
          currentPhase={currentPhase}
          setDevCardDrawer={setDevCardDrawer}
          demo={demo}
        />
        <LogsSidePanel demo={demo} />
        {currentPhase === "game_over" && (
          <GameOver gameState={demo} myIndex={myIndex}></GameOver>
        )}
        {currentPhase !== "game_over" && (
          <>
            {finalRound && <div className="text-white">راند آخر</div>}
            <div className="flex-1 w-full bg-gray-900 flex flex-col items-center pt-4 pb-1 px-2 text-white">
              امتیاز پرستیژ: {prestigePoints}
            </div>
            <div className="flex-1 w-full bg-gray-900 flex flex-col items-center pt-1 pb-2 px-2 text-white">
              نوبت:{" "}
              {turn === myIndex ? " من" : `${players[turn].name} (${turn + 1})`}
            </div>

            <div className="w-full max-w-2xl flex flex-row flex-wrap gap-2 justify-center mb-6">
              {nobleTilesDeck &&
                Array.from({ length: players.length + 1 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-14 h-18 sm:w-20 sm:h-24 flex items-center justify-center"
                  >
                    {nobleTilesDeck && nobleTilesDeck[idx] ? (
                      <NobleTileCard
                        key={nobleTilesDeck.length}
                        // uuu={"44"}
                        uuu={`${nobleTilesDeck.length}`}
                        cost={nobleTilesDeck[idx].cost}
                        prestigePoints={nobleTilesDeck[idx].prestigePoints}
                        player={player}
                        onClick={() =>
                          setNobleCardDrawer({
                            open: true,
                            nobleCard: nobleTilesDeck[idx],
                          })
                        }
                        disabled={
                          turn !== myIndex || currentPhase !== "noble_phase"
                        }
                      />
                    ) : (
                      <div className="w-14 h-20 sm:w-20 sm:h-28 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-xs">
                        Noble
                      </div>
                    )}
                  </div>
                ))}
            </div>

            <div
              className="w-full max-w-2xl flex flex-row flex-wrap gap-2 justify-center mb-6"
              ref={thirdrowDevCardsRef}
            >
              <DevCard
                key={devCardsDeckLengths[2]}
                levelIndex={3}
                amount={devCardsDeckLengths[2]}
                player={player}
                onClick={() =>
                  setDevCardDrawer({
                    open: true,
                    devCard: {
                      color: "unknown",
                      cost: "unknown",
                      prestigePoints: "unknown",
                      level: 3,
                    },
                    reserved: false,
                  })
                }
                disabled={
                  turn !== myIndex ||
                  currentPhase === "noble_phase" ||
                  devCardsDeckLengths[3] === 0
                }
              />
              {devCardsVisible[2] &&
                Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-14 h-24 sm:w-20 sm:h-32 flex items-center justify-center"
                  >
                    {devCardsVisible[2] && devCardsVisible[2][idx] ? (
                      <DevCard
                        key={`${devCardsVisible[2][idx].level}${idx}`}
                        color={devCardsVisible[2][idx].color}
                        cost={devCardsVisible[2][idx].cost}
                        prestigePoints={devCardsVisible[2][idx].prestigePoints}
                        level={devCardsVisible[2][idx].level}
                        player={player}
                        onClick={() =>
                          setDevCardDrawer({
                            open: true,
                            devCard: devCardsVisible[2][idx],
                            reserved: false,
                          })
                        }
                        disabled={
                          turn !== myIndex || currentPhase === "noble_phase"
                        }
                        className="cursor-pointer"
                      />
                    ) : (
                      <div className="w-14 h-24 sm:w-20 sm:h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-xs">
                        سطح 3
                      </div>
                    )}
                  </div>
                ))}
            </div>

            <div className="w-full max-w-2xl flex flex-row flex-wrap gap-2 justify-center mb-6">
              <DevCard
                key={devCardsDeckLengths[1]}
                levelIndex={2}
                amount={devCardsDeckLengths[1]}
                player={player}
                onClick={() =>
                  setDevCardDrawer({
                    open: true,
                    devCard: {
                      color: "unknown",
                      cost: "unknown",
                      prestigePoints: "unknown",
                      level: 2,
                    },
                    reserved: false,
                  })
                }
                disabled={
                  turn !== myIndex ||
                  currentPhase === "noble_phase" ||
                  devCardsDeckLengths[1] === 0
                }
              />
              {devCardsVisible[1] &&
                Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-14 h-24 sm:w-20 sm:h-32 flex items-center justify-center"
                  >
                    {devCardsVisible[1] && devCardsVisible[1][idx] ? (
                      <DevCard
                        key={`${devCardsVisible[1][idx].level}${idx}`}
                        color={devCardsVisible[1][idx].color}
                        cost={devCardsVisible[1][idx].cost}
                        prestigePoints={devCardsVisible[1][idx].prestigePoints}
                        level={devCardsVisible[1][idx].level}
                        player={player}
                        onClick={() =>
                          setDevCardDrawer({
                            open: true,
                            devCard: devCardsVisible[1][idx],
                            reserved: false,
                          })
                        }
                        disabled={
                          turn !== myIndex || currentPhase === "noble_phase"
                        }
                        className="cursor-pointer"
                      />
                    ) : (
                      <div className="w-14 h-24 sm:w-20 sm:h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-xs">
                        سطح 2
                      </div>
                    )}
                  </div>
                ))}
            </div>
            <div className="w-full max-w-2xl flex flex-row flex-wrap gap-2 justify-center mb-6">
              <DevCard
                key={devCardsDeckLengths[0]}
                levelIndex={1}
                amount={devCardsDeckLengths[0]}
                player={player}
                onClick={() =>
                  setDevCardDrawer({
                    open: true,
                    devCard: {
                      color: "unknown",
                      cost: "unknown",
                      prestigePoints: "unknown",
                      level: 1,
                    },
                    reserved: false,
                  })
                }
                disabled={
                  turn !== myIndex ||
                  currentPhase === "noble_phase" ||
                  devCardsDeckLengths[0] === 0
                }
              />
              {devCardsVisible[0] &&
                Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-14 h-24 sm:w-20 sm:h-32 flex items-center justify-center "
                  >
                    {devCardsVisible[0] && devCardsVisible[0][idx] ? (
                      <DevCard
                        key={`${devCardsVisible[0][idx].level}${idx}`}
                        color={devCardsVisible[0][idx].color}
                        cost={devCardsVisible[0][idx].cost}
                        prestigePoints={devCardsVisible[0][idx].prestigePoints}
                        level={devCardsVisible[0][idx].level}
                        player={player}
                        onClick={() =>
                          setDevCardDrawer({
                            open: true,
                            devCard: devCardsVisible[0][idx],
                            reserved: false,
                          })
                        }
                        disabled={
                          turn !== myIndex || currentPhase === "noble_phase"
                        }
                        className="cursor-pointer"
                      />
                    ) : (
                      <div className="w-14 h-24 sm:w-20 sm:h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-xs">
                        سطح 1
                      </div>
                    )}
                  </div>
                ))}
            </div>
            <div
              className="w-full max-w-2xl flex flex-row-reverse flex-wrap gap-2 justify-center mb-6"
              ref={tokensRowRef}
            >
              {chipQuantities &&
                chipQuantities.map((chip, idx) => (
                  <Chip
                    key={idx}
                    color={chip.color}
                    quantity={chip.quantity}
                    onClick={
                      myIndex === turn && chip.color !== "yellow"
                        ? () => {
                            setChipDrawer({ open: true, color: chip.color });
                            next();
                          }
                        : undefined
                    }
                    disabled={
                      myIndex !== turn ||
                      currentPhase === "noble_phase" ||
                      chip.color === "yellow"
                    }
                  />
                ))}
            </div>
          </>
        )}
        <ChipSelectDrawer
          ref={chipSelectDrawerRef}
          demo={demo}
          noBackdrop={
            visible && steps[current]?.refHighlight === chipSelectDrawerRef
          }
          key={`${chipQuantities[0].quantity}${chipQuantities[1].quantity}${chipQuantities[2].quantity}${chipQuantities[3].quantity}${chipQuantities[4].quantity}${chipQuantities[5].quantity}`}
          open={chipDrawer.open && turn === myIndex}
          onClose={() => setChipDrawer({ open: false, color: null })}
          availableChips={chipQuantities}
          initialColor={chipDrawer.color}
        />
        <DevCardBuyDrawer
          key={devCardDrawer?.devCard?.index}
          open={devCardDrawer.open}
          onClose={() =>
            setDevCardDrawer({ open: false, devCard: null, reserved: false })
          }
          devCard={devCardDrawer?.devCard}
          reserved={devCardDrawer?.reserved}
          onConfirm={() =>
            setDevCardDrawer({ open: false, devCard: null, reserved: false })
          }
          player={player}
        />
        <NobleCardBuyDrawer
          key={nobleTilesDeck.length}
          open={nobleCardDrawer.open}
          onClose={() => setNobleCardDrawer({ open: false, nobleCard: null })}
          nobleCard={nobleCardDrawer?.nobleCard}
          onConfirm={() => setNobleCardDrawer({ open: false, nobleCard: null })}
          player={player}
        />
        {currentPhase === "chips_withdraw" && (
          <ChipWithdrawDrawer
            key={`${chipQuantities[0].quantity}${chipQuantities[1].quantity}${chipQuantities[2].quantity}${chipQuantities[3].quantity}${chipQuantities[4].quantity}${chipQuantities[5].quantity}`}
            open={currentPhase === "chips_withdraw" && turn === myIndex}
            onClose={() => setChipDrawer({ open: false, color: null })}
            player={player}
            initialColor={chipDrawer.color}
          />
        )}
      </div>
    </>
  );
}
