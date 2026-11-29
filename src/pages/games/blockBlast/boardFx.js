import { BOARD_SIZE } from "./constants"

export const cellKeyOf = (r, c) => `${r}-${c}`

/**
 * Delay tiap sel saat pecah, dihitung dari jarak ke titik penempatan supaya
 * efeknya bergelombang dari blok yang baru diletakkan.
 */
export function buildClearCells(board, rowsToClear, colsToClear, origin, stagger) {
  const cells = new Map()
  const push = (r, c) => {
    const key = cellKeyOf(r, c)
    if (cells.has(key)) return
    const distance = Math.hypot(r - origin.r, c - origin.c)
    cells.set(key, {
      r,
      c,
      delay: distance * stagger,
      colorId: board[r]?.[c]?.id ?? null,
    })
  }

  rowsToClear.forEach((r) => {
    for (let c = 0; c < board.length; c++) push(r, c)
  })
  colsToClear.forEach((c) => {
    for (let r = 0; r < board.length; r++) push(r, c)
  })

  return cells
}

export function maxClearDelay(cells) {
  let max = 0
  cells.forEach((value) => {
    if (value.delay > max) max = value.delay
  })
  return max
}

/**
 * Partikel kotak kecil & percikan energi berwarna tile yang pecah.
 * Deterministik supaya render tetap pure; posisi & arah dari indeks sel.
 */
export function buildParticles(cells, perCell = 4) {
  const particles = []
  cells.forEach(({ r, c, delay, colorId }, key) => {
    for (let i = 0; i < perCell; i++) {
      const seed = (r * 31 + c * 17 + i * 53 + key.length) % 97
      const angle = ((seed / 97) * Math.PI * 2 + i * 1.55) % (Math.PI * 2)
      const speed = 22 + ((seed * 9) % 34)
      const isSpark = i % 2 === 1
      particles.push({
        key: `${key}-${i}`,
        x: ((c + 0.5) / BOARD_SIZE) * 100,
        y: ((r + 0.5) / BOARD_SIZE) * 100,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed - 14,
        size: isSpark ? 3 + (seed % 3) : 4 + ((seed * 13) % 5),
        rot: (seed * 19) % 360,
        isSpark,
        delay: delay + i * 20,
        colorId,
      })
    }
  })
  return particles
}

/**
 * Menghasilkan daftar sinar laser menyapu untuk tiap baris dan kolom yang dibersihkan.
 */
export function buildLineBeams(rowsToClear = [], colsToClear = []) {
  const beams = []
  rowsToClear.forEach((r, idx) => {
    beams.push({
      key: `row-${r}`,
      kind: "row",
      posPct: ((r + 0.5) / BOARD_SIZE) * 100,
      delay: idx * 35,
    })
  })
  colsToClear.forEach((c, idx) => {
    beams.push({
      key: `col-${c}`,
      kind: "col",
      posPct: ((c + 0.5) / BOARD_SIZE) * 100,
      delay: idx * 35,
    })
  })
  return beams
}
