import { memo, useMemo } from "react"
import { motion } from "motion/react"
import { BOARD_SIZE, TIMING } from "./constants"
import { CandyBlock } from "./Block"
import { buildLineBeams, buildParticles, cellKeyOf } from "./boardFx"
import { PALETTE_BY_ID } from "./shapes"

const BoardCell = memo(function BoardCell({
  r,
  c,
  cell,
  previewKind,
  previewColor,
  willClear,
  blastDelay,
  reduceMotion,
}) {
  const blasting = blastDelay != null

  if (cell) {
    return (
      <motion.div
        data-cell={`${r}-${c}`}
        initial={reduceMotion ? false : { scale: 0.72, opacity: 0.35 }}
        animate={
          blasting ? { scale: [1, 1.15, 0.05], opacity: [1, 1, 0] } : { scale: 1, opacity: 1 }
        }
        transition={
          blasting
            ? {
                duration: reduceMotion ? 0.12 : TIMING.clearDurationMs / 1000,
                delay: reduceMotion ? 0 : (blastDelay ?? 0) / 1000,
                ease: "easeOut",
                times: [0, 0.3, 1],
              }
            : { type: "spring", stiffness: 460, damping: 24 }
        }
        className="relative"
      >
        <CandyBlock color={cell} />
        {willClear && (
          <span className="bb-cell-light" aria-hidden="true">
            <span className="bb-cell-light-inner" />
          </span>
        )}
        {previewKind === 2 && <span className="bb-cell-invalid" aria-hidden="true" />}
      </motion.div>
    )
  }

  return (
    <div className="relative" data-cell={`${r}-${c}`}>
      <span className="bb-slot" aria-hidden="true" />
      {previewKind === 1 && (
        <span
          className="bb-cell-preview"
          aria-hidden="true"
          style={{
            background: previewColor?.previewBg,
            boxShadow: `inset 0 0 0 1.5px ${previewColor?.previewBorder}`,
          }}
        />
      )}
      {previewKind === 2 && <span className="bb-cell-invalid" aria-hidden="true" />}
      {willClear && (
        <span className="bb-cell-glow" aria-hidden="true" style={{ color: previewColor?.mid }} />
      )}
    </div>
  )
})

export const BoardGrid = memo(function BoardGrid({
  board,
  preview,
  highlight,
  clearFx,
  streak = 0,
  boardRef,
  reduceMotion,
}) {
  const particles = useMemo(
    () => (clearFx && !reduceMotion ? buildParticles(clearFx.cells, 4) : []),
    [clearFx, reduceMotion]
  )

  const beams = useMemo(
    () =>
      clearFx && !reduceMotion
        ? buildLineBeams(clearFx.rowsToClear, clearFx.colsToClear)
        : [],
    [clearFx, reduceMotion]
  )

  const boardComboClass =
    streak >= 4 ? "bb-board-overdrive" : streak >= 2 ? "bb-board-combo" : ""

  return (
    <div
      ref={boardRef}
      className={`bb-board relative grid aspect-square w-full touch-none grid-cols-8 gap-[5px] rounded-[26px] p-2 select-none ${boardComboClass}`}
    >
      {board.map((row, r) =>
        row.map((cell, c) => {
          const key = cellKeyOf(r, c)
          const previewKind = preview?.cells.has(key) ? (preview.valid ? 1 : 2) : 0
          const willClear = highlight
            ? highlight.rows.has(r) || highlight.cols.has(c)
            : false
          const blast = clearFx ? clearFx.cells.get(key) : null

          return (
            <BoardCell
              key={`${key}-${cell?.id ?? "empty"}`}
              r={r}
              c={c}
              cell={cell}
              previewKind={previewKind}
              previewColor={preview?.color}
              willClear={willClear}
              blastDelay={blast ? blast.delay : null}
              reduceMotion={reduceMotion}
            />
          )
        })
      )}

      {/* Laser Beams, Shockwaves & Shatter Particles */}
      {clearFx && !reduceMotion && (
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[26px]">
          {clearFx.perfect && <div className="bb-supernova-flash" />}

          {clearFx.origin && (
            <span
              className="bb-shockwave-ring"
              style={{
                left: `${((clearFx.origin.c + 0.5) / BOARD_SIZE) * 100}%`,
                top: `${((clearFx.origin.r + 0.5) / BOARD_SIZE) * 100}%`,
              }}
            />
          )}

          {beams.map((beam) => (
            <span
              key={beam.key}
              className={beam.kind === "row" ? "bb-laser-row" : "bb-laser-col"}
              style={
                beam.kind === "row"
                  ? { top: `${beam.posPct}%`, animationDelay: `${beam.delay}ms` }
                  : { left: `${beam.posPct}%`, animationDelay: `${beam.delay}ms` }
              }
            />
          ))}

          {particles.map((particle) => {
            const colorHex = PALETTE_BY_ID[particle.colorId]?.mid ?? "#ffffff"
            return (
              <span
                key={particle.key}
                className={`bb-particle ${particle.isSpark ? "bb-particle-spark" : ""}`}
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  width: particle.size,
                  height: particle.size,
                  background: particle.isSpark ? "#ffffff" : colorHex,
                  boxShadow: `0 0 8px ${colorHex}`,
                  animationDelay: `${particle.delay}ms`,
                  "--bb-dx": `${particle.dx}px`,
                  "--bb-dy": `${particle.dy}px`,
                  "--bb-rot": `${particle.rot}deg`,
                }}
              />
            )
          })}
        </div>
      )}
    </div>
  )
})
