<script setup lang="ts">
import { Engine, Render, Runner, Bodies, Body, Composite, Events, MouseConstraint, Mouse } from 'matter-js'
import { coinRadius, networkWorldArea } from '~/lib/networkCoins'

const { icons } = defineProps<{ icons: string[] }>()

const parent = shallowRef()
const canvas = shallowRef()

// Everything the simulation holds, released when the section goes away.
let dispose: (() => void) | undefined

onMounted(async () => {
  await nextTick()
  if (!canvas.value || !parent.value) return

  // create an engine

  const engine = Engine.create(),
    world = engine.world

  // create a renderer

  const render = Render.create({
    canvas: canvas.value,
    engine: engine,
    options: {
      width: parent.value.clientWidth,
      height: parent.value.clientHeight,
      showAngleIndicator: false,
      wireframes: false,
      background: 'transparent',
      pixelRatio: window.devicePixelRatio || 1
    }
  })

  // create runner

  const runner = Runner.create()

  // create walls

  const wallOptions = {
    isStatic: true,
    render: {
      visible: false,
      lineWidth: 20
    }
  }
  const wallWidth = 1000
  const wallHeight = 1600
  const multiplayer = Math.sqrt(networkWorldArea / (parent.value.clientWidth * parent.value.clientHeight))
  const width = parent.value.clientWidth * multiplayer
  const height = parent.value.clientHeight * multiplayer

  const top = Bodies.rectangle(wallHeight / 2, -wallWidth / 2, wallHeight, wallWidth, wallOptions)
  const floor = Bodies.rectangle(wallHeight / 2, height + wallWidth / 2, wallHeight, wallWidth, wallOptions)
  const leftWall = Bodies.rectangle(-wallWidth / 2, wallHeight / 2, wallWidth, wallHeight, wallOptions)
  const rightWall = Bodies.rectangle(width + wallWidth / 2, wallHeight / 2, wallWidth, wallHeight, wallOptions)

  // create chain icons

  const chains = icons.map((icon, i) => {
    const size = coinRadius(icons.length, i)
    return Bodies.circle(Math.random() * width, Math.random() * height / 1.5, size, {
      density: 0.0006,
      frictionAir: 0.01,
      restitution: 0.03,
      friction: 0.01,
      render: {
        sprite: {
          texture: icon,
          xScale: size / 24,
          yScale: size / 24,
        }
      }
    })
  })

  Composite.add(world, [top, floor, leftWall, rightWall, ...chains])

  const mouse = Mouse.create(render.canvas)
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse,
    constraint: {
      stiffness: 0.2,
      render: { visible: false }
    }
  })
  render.mouse = mouse

  // Matter stores these DOM listeners on Mouse but omits them from its types.
  const handlers = mouse as Mouse & Record<'mousemove' | 'mousedown' | 'mouseup' | 'mousewheel', EventListener>
  Composite.add(world, mouseConstraint)
  // Leave the wheel available for scrolling the page.
  mouse.element.removeEventListener('wheel', handlers.mousewheel)

  // fit the render viewport to the scene

  Render.lookAt(render, {
    min: { x: 0, y: 0 },
    max: { x: width, y: height }
  })

  const run = () => {
    Runner.run(runner, engine)
    Render.run(render)

    // pull the coins up
    chains.forEach(body => {
      const forceMagnitude = 0.02 * body.mass

      Body.applyForce(body, body.position, {
        x: 0,
        y: -forceMagnitude - Math.random() * forceMagnitude
      })
    })
  }

  const stop = () => {
    Runner.stop(runner)
    Render.stop(render)
  }

  const observer = new IntersectionObserver(entries => {
    const entry = entries[entries.length - 1]
    if (entry?.isIntersecting) run()
    else stop()
  }, { rootMargin: '200px 0px' })

  observer.observe(canvas.value)

  // resize canvas

  const resizeHandler = () => {
    const multiplayer = Math.sqrt(networkWorldArea / (parent.value.clientWidth * parent.value.clientHeight))
    const width = parent.value.clientWidth * multiplayer
    const height = parent.value.clientHeight * multiplayer

    const dx = width + wallWidth / 2 - rightWall.position.x
    const dy = height + wallWidth / 2 - floor.position.y

    // @ts-ignore
    Render.setSize(render, parent.value.clientWidth, parent.value.clientHeight)

    Body.translate(rightWall, { x: dx, y: 0 })
    Body.translate(floor, { x: 0, y: dy })

    Render.lookAt(render, {
      min: { x: 0, y: 0 },
      max: { x: width, y: height }
    })
  }

  window.addEventListener('resize', resizeHandler)

  dispose = () => {
    window.removeEventListener('resize', resizeHandler)
    observer.disconnect()
    stop()
    for (const [name, handler] of [
      ['mousemove', handlers.mousemove], ['mousedown', handlers.mousedown], ['mouseup', handlers.mouseup],
      ['touchmove', handlers.mousemove], ['touchstart', handlers.mousedown], ['touchend', handlers.mouseup],
    ] as const) {
      mouse.element.removeEventListener(name, handler)
    }
    Mouse.clearSourceEvents(mouse)
    Events.off(engine, 'beforeUpdate')
    Composite.clear(world, false)
    Engine.clear(engine)
  }
})

onBeforeUnmount(() => dispose?.())
</script>

<template>
  <div class="parent" ref="parent">
    <!-- The coins are decoration; the networks they stand for are in the
         search list beside them. -->
    <canvas ref="canvas" aria-hidden="true" />
  </div>
</template>

<style scoped>
.parent {
  position: relative;
  overflow: hidden;
}

.parent canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
