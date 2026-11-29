import assert from 'node:assert/strict'
import test from 'node:test'
import { restingCoins } from '../src/lib/networkCoins.ts'

test('a field with no area or no icons stays empty', () => {
  assert.deepEqual(restingCoins(32, 0, 600), [])
  assert.deepEqual(restingCoins(32, 400, 0), [])
  assert.deepEqual(restingCoins(0, 400, 600), [])
})

test('the still pile fits the field, with every circle resting on the floor or another circle', () => {
  const epsilon = 1e-8
  for (const [width, height] of [[320, 600], [390, 565], [1420, 688], [1600, 35], [35, 1600]]) {
    for (const count of [1, 12, 32]) {
      const coins = restingCoins(count, width, height)
      assert.equal(coins.length, count)
      assert.deepEqual(coins, restingCoins(count, width, height))
      for (const [index, coin] of coins.entries()) {
        const { x, y, radius } = coin
        assert.ok(radius > 0 && x >= radius - epsilon && x + radius <= width + epsilon)
        assert.ok(y >= radius - epsilon && y + radius <= height + epsilon)
        let supported = Math.abs(y - radius) < epsilon
        for (const previous of coins.slice(0, index)) {
          const gap = Math.hypot(x - previous.x, y - previous.y) - radius - previous.radius
          assert.ok(gap >= -epsilon, 'overlapping circles')
          if (Math.abs(gap) < epsilon && y >= previous.y) supported = true
        }
        assert.ok(supported, 'floating circle')
      }
    }
  }
})
