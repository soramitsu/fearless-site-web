export const networkWorldArea = 600_000
export const coinRadius = (count: number, index: number) => 18 + count - index

type Coin = { x: number, y: number, radius: number }

// Positions are measured from the floor. Drop each circle at the lowest of
// 64 sample positions. At horizontal separation dx the touching centres
// have vertical separation sqrt((r1 + r2)² - dx²).
export function restingCoins(count: number, width: number, height: number): Coin[] {
  const coins: Coin[] = []
  if (!count || width <= 0 || height <= 0) return coins

  const maxDiameter = 2 * coinRadius(count, 0)
  const scale = Math.min(Math.sqrt(width * height / networkWorldArea), width / maxDiameter, height / maxDiameter)
  const goldenTurn = (Math.sqrt(5) - 1) / 2
  for (let i = 0; i < count; i++) {
    const radius = coinRadius(count, i) * scale
    // Start successive searches a golden turn apart to spread the first row.
    const start = (0.5 + i * goldenTurn) % 1
    let bestX = 0
    let bestY = Infinity
    for (let sample = 0; sample < 64; sample++) {
      const x = radius + ((start + sample / 64) % 1) * (width - 2 * radius)
      let y = radius
      for (const placed of coins) {
        const distance = radius + placed.radius
        const dx = x - placed.x
        if (Math.abs(dx) < distance) {
          y = Math.max(y, placed.y + Math.sqrt(distance * distance - dx * dx))
        }
      }
      if (y < bestY) {
        bestX = x
        bestY = y
      }
      if (y === radius) break
    }
    coins.push({ x: bestX, y: bestY, radius })
  }
  return coins
}
