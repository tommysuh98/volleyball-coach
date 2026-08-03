/**
 * Dynamic Time Warping over two 1D signals (e.g. an elbow angle over time).
 * Aligns sequences of different length/speed and returns the optimal
 * index-to-index mapping plus the total alignment cost.
 */
export interface DtwResult {
  cost: number
  /** pairs of [indexA, indexB] describing the optimal alignment path, in order */
  path: Array<[number, number]>
}

export function dtw(a: number[], b: number[]): DtwResult {
  const n = a.length
  const m = b.length
  const cost: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(Infinity))
  cost[0][0] = 0

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const d = Math.abs(a[i - 1] - b[j - 1])
      cost[i][j] = d + Math.min(cost[i - 1][j], cost[i][j - 1], cost[i - 1][j - 1])
    }
  }

  const path: Array<[number, number]> = []
  let i = n
  let j = m
  while (i > 0 || j > 0) {
    path.unshift([i - 1, j - 1])
    if (i === 0) {
      j -= 1
    } else if (j === 0) {
      i -= 1
    } else {
      const diag = cost[i - 1][j - 1]
      const up = cost[i - 1][j]
      const left = cost[i][j - 1]
      if (diag <= up && diag <= left) {
        i -= 1
        j -= 1
      } else if (up <= left) {
        i -= 1
      } else {
        j -= 1
      }
    }
  }

  return { cost: cost[n][m], path }
}
