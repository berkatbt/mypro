import React from 'react'
import { Bot, Crown, User } from 'lucide-react'
import { COLOR_CONFIG, GAME_PHASES } from './constants'
import Dice from './Dice'

export default function PlayerPanel({
  player,
  isActive = false,
  phase,
  currentDice,
  rollSeq = 0,
  isRolling = false,
  timerSeconds = null,
  onRoll,
}) {
  const config = COLOR_CONFIG[player.color]
  const isHuman = !player.isBot
  const canRoll = isActive && isHuman && phase === GAME_PHASES.WAIT_ROLL && !isRolling

  return (
    <div
      style={{
        '--glow-color': config.hex,
      }}
      className={`relative flex items-center justify-between gap-2 rounded-2xl border px-3 py-2 backdrop-blur-md transition-all duration-300 ${
        isActive
          ? 'turn-ring-active border-white/80 bg-[#131a3a]/95 shadow-lg'
          : 'border-white/[0.08] bg-[#0b1024]/75 opacity-80'
      }`}
    >
      {/* Player Avatar & Info */}
      <div className="flex min-w-0 items-center gap-2.5">
        <div
          className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-bold text-white shadow-md ring-1 ring-white/25"
          style={{
            background: `linear-gradient(145deg, ${config.hex}, ${config.accentHex})`,
          }}
        >
          {player.isBot ? <Bot size={16} /> : <User size={16} />}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-xs font-bold text-white">
              {player.name}
            </span>
            {player.hasWon && (
              <span className="shrink-0 text-amber-400">
                <Crown size={13} />
              </span>
            )}
          </div>

          {/* Tokens Home Indicator (4 dots) */}
          <div className="mt-1 flex items-center gap-1">
            {[0, 1, 2, 3].map((idx) => {
              const isHome = idx < player.tokensAtHome
              return (
                <span
                  key={`${idx}-${isHome ? 'home' : 'out'}`}
                  className={`h-2 w-2 rounded-full border transition-all ${
                    isHome
                      ? 'ludo-home-dot-pop border-amber-400 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]'
                      : 'border-white/20 bg-white/5'
                  }`}
                />
              )
            })}
            <span className="ml-1 text-[10px] font-semibold text-slate-400 tabular-nums">
              {player.tokensAtHome}/4
            </span>
          </div>
        </div>
      </div>

      {/* Dice display on the active player panel */}
      {isActive ? (
        <div className="flex items-center gap-2">
          {timerSeconds !== null && timerSeconds > 0 && (
            <span className="rounded-full border border-amber-400/30 bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold text-amber-300 tabular-nums">
              {timerSeconds}s
            </span>
          )}
          <Dice
            value={currentDice}
            rollSeq={rollSeq}
            isRolling={isRolling}
            isWaiting={canRoll}
            disabled={!canRoll}
            onRoll={onRoll}
          />
        </div>
      ) : (
        <span
          className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold text-slate-400"
        >
          {player.hasWon ? 'Selesai' : config.name}
        </span>
      )}
    </div>
  )
}
