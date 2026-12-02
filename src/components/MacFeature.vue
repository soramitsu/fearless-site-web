<script setup lang="ts">
import { macAppUrl } from '~/lib/appLinks'

const screens = [
  { label: 'Portfolio', file: 'mac-wallet', alt: 'Fearless Wallet on Mac showing portfolio balances, allocation, and recent activity' },
  { label: 'Assets', file: 'mac-assets', alt: 'Mac wallet asset table with Polkadot selected and its balance shown in the inspector' },
  { label: 'Send review', file: 'mac-send-review', alt: 'Mac transfer review showing the recipient, network, and fee for a sample DOT transfer' },
]
const selected = ref(screens[0]!)
const feature = ref<HTMLElement>()
const stage = ref<HTMLElement>()

// Move the viewpoint across parallel planes. The lid stays level while the
// sunset, solar figure, and front of the keyboard travel at different depths.
let pointer: { x: number, y: number } | undefined
let visible = false
let frame = 0
let motion: MediaQueryList | undefined
let observer: IntersectionObserver | undefined
const clamp = (value: number) => Math.max(-1, Math.min(1, value))

function updateView() {
  frame = 0
  if (!feature.value || !stage.value || !motion?.matches) return
  const box = stage.value.getBoundingClientRect()
  if (!box.width || !box.height) return
  const x = pointer ? clamp(2 * (pointer.x - box.left) / box.width - 1) : 0
  const y = pointer ? clamp(2 * (pointer.y - box.top) / box.height - 1) : 0
  const scroll = clamp((window.innerHeight - 2 * box.top - box.height) / (window.innerHeight + box.height))
  const style = feature.value.style
  style.setProperty('--view-x', x.toFixed(3))
  style.setProperty('--view-y', y.toFixed(3))
  style.setProperty('--scroll', scroll.toFixed(3))
}

function scheduleView() {
  if (visible && motion?.matches && !frame) frame = requestAnimationFrame(updateView)
}

function movePointer(event: PointerEvent) {
  if (event.pointerType === 'touch' || !motion?.matches) return
  pointer = { x: event.clientX, y: event.clientY }
  scheduleView()
}

function resetPointer() {
  pointer = undefined
  scheduleView()
}

onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  motion.addEventListener('change', resetPointer)
  if (stage.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting
      if (!visible) pointer = undefined
      scheduleView()
    })
    observer.observe(stage.value)
  } else {
    visible = true
    scheduleView()
  }
  window.addEventListener('scroll', scheduleView, { passive: true })
  window.addEventListener('resize', scheduleView)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer?.disconnect()
  motion?.removeEventListener('change', resetPointer)
  window.removeEventListener('scroll', scheduleView)
  window.removeEventListener('resize', scheduleView)
})
</script>

<template>
  <section id="mac" class="w px-3xs" aria-labelledby="mac-title">
    <div ref="feature" class="feature lit rounded-s">
      <ShikibanMarks />
      <div class="copy">
        <h2 id="mac-title" class="mb-s">Fearless Wallet <span>for Mac</span></h2>
        <p class="text-s mb-m">
          Explore your portfolio, inspect a balance, and send XOR, BTC, or ETH from your desktop.
          Approve transfers with Touch ID on supported Macs.
        </p>
        <Button :href="macAppUrl" title="Get it on the Mac App Store" icon="appstore" accent />
        <p class="requirement mt-xs">Requires macOS 14 Sonoma or later.</p>
      </div>
      <div ref="stage" class="stage" @pointermove="movePointer" @pointerleave="resetPointer" @pointercancel="resetPointer">
        <div class="scene">
          <div class="sun"><ShikibanSolar :groups="['ring', 'hexagram', 'ray']" /></div>
          <div class="computer">
            <div class="display">
              <img id="mac-preview" :src="`/features/${selected.file}.webp`" :alt="selected.alt"
                width="1286" height="804" loading="lazy" decoding="async" />
            </div>
            <div class="base" aria-hidden="true"></div>
          </div>
        </div>
        <fieldset class="picker">
          <legend class="visually-hidden">Preview a Mac wallet screen</legend>
          <label v-for="screen in screens" :key="screen.file">
            <input v-model="selected" type="radio" name="mac-preview-screen" :value="screen" aria-controls="mac-preview" />
            <span>{{ screen.label }}</span>
          </label>
        </fieldset>
      </div>
    </div>
  </section>
</template>

<style scoped>
#mac {
  scroll-margin-top: var(--space-xxl);
}

.feature {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  align-items: center;
  background: var(--fw-ink);
}

.copy {
  position: relative;
  z-index: 1;
  padding: var(--space-l) var(--space-m) 0;
}

.copy h2 {
  font-size: clamp(3.3rem, 4.6vw, 6rem);
  line-height: 1.05;
  letter-spacing: -.045em;
}

.copy h2 span {
  display: block;
  width: fit-content;
  font-size: 1.35em;
  color: var(--fw-gold);
  background: linear-gradient(105deg, var(--fw-gold-core) 8%, var(--fw-gold) 36%, var(--fw-ember) 65%, var(--fw-pink-text));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.copy p {
  max-width: 36ch;
  color: var(--fw-text-soft);
}

.copy .requirement {
  color: var(--fw-text-muted);
  font-size: max(14px, var(--text-xs));
}

.stage {
  min-width: 0;
  position: relative;
  isolation: isolate;
  text-align: center;
  padding: clamp(4.6rem, 8vw, 10rem) 1.4rem var(--space-m);
}

.scene {
  position: relative;
  perspective: 100rem;
  margin-bottom: 13%;
}

.sun {
  position: absolute;
  pointer-events: none;
  z-index: -1;
  width: 91%;
  aspect-ratio: 1;
  left: 50%;
  top: 43%;
  transform: translate(-50%, -50%) translateZ(-14rem) scale(1.14);
  opacity: .72;
}

.computer {
  position: relative;
  width: 88%;
  margin-inline: auto;
  transform-style: preserve-3d;
  transform: translateZ(5rem) scale(.95);
}

.display {
  position: relative;
  padding: 1.25% 1.25% 1.8%;
  border: 1px solid #bda7b9;
  border-radius: 2.4% 2.4% 1% 1% / 4% 4% 2% 2%;
  background: #160f1e;
  box-shadow: inset 0 1px 2px #79667d, 0 1.6rem 2.5rem rgba(12, 4, 27, .55);
}

.display img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: .4rem;
}

.base {
  position: absolute;
  inset: 100% 0 auto;
  aspect-ratio: 6 / 1;
  transform-origin: top center;
  transform: rotateX(77deg);
  border-radius: 0 0 2.5% 2.5% / 0 0 12% 12%;
  background: linear-gradient(100deg, #ada2b2, #e5dfe6 36%, #b3a7b7 78%, #948799);
  box-shadow: inset 0 -4px 1px #786f82, 0 5px 0 #5c5367;
}

/* The key wells and trackpad lie on the deck, hinged to the screen. */
.base::before,
.base::after {
  content: '';
  position: absolute;
  border-radius: 3px;
}

.base::before {
  inset: 7% 8% 36%;
  background:
    repeating-linear-gradient(0deg, transparent 0 20%, #a198a9 20% 25%),
    repeating-linear-gradient(90deg, #332d3e 0 5.7%, #a198a9 5.7% 6.3%);
}

.base::after {
  inset: 68% 36% 7%;
  border: 1px solid #817989;
}

@media (prefers-reduced-motion: no-preference) {
  .scene {
    perspective-origin: calc(50% + var(--view-x, 0) * 45%)
      clamp(5%, calc(50% + var(--view-y, 0) * 25% + var(--scroll, 0) * 85%), 95%);
    transition: perspective-origin var(--d-255) var(--ease-glide);
  }

  .feature::before,
  .stage::before {
    transform: translate3d(calc(var(--view-x, 0) * 3rem), calc(var(--view-y, 0) * 1rem + var(--scroll, 0) * 2rem), 0);
    transition: transform var(--d-255) var(--ease-glide);
  }
}

.picker {
  display: none;
  position: relative;
  width: fit-content;
  max-width: 100%;
  margin: var(--space-s) auto 0;
  padding: 3px;
  border: 1px solid rgba(255, 213, 138, .45);
  border-radius: 3rem;
  background: var(--fw-ink);
}

.js .picker {
  display: flex;
}

.picker label {
  position: relative;
  cursor: pointer;
}

.picker input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.picker span {
  display: grid;
  place-items: center;
  min-height: 44px;
  padding: 0 clamp(9px, 1.3vw, 20px);
  border-radius: 3rem;
  font-size: max(14px, var(--text-xs));
  font-weight: 600;
  color: var(--fw-text-soft);
}

.picker input:checked + span {
  background: var(--fw-gold-core);
  color: var(--fw-ink);
}

.picker input:focus-visible + span {
  outline: 2px solid white;
  outline-offset: -3px;
  box-shadow: inset 0 0 0 5px var(--fw-ink);
}

@media (max-width: 799px) {
  .scene {
    width: 92%;
    max-width: 58rem;
    margin-inline: auto;
  }

  .stage {
    overflow: clip;
  }

  .stage::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: -3.2rem;
    background:
      linear-gradient(180deg, var(--fw-ink), rgba(26, 14, 62, .2) 30%, transparent 55%, rgba(18, 10, 46, .8)),
      url('/brand/sky.webp') center / cover;
  }

  .sun {
    top: 55%;
    width: 85%;
  }
}

@media (min-width: 800px) {
  .feature {
    grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr);
  }

  .feature::before {
    content: '';
    position: absolute;
    inset: -3.2rem;
    z-index: -1;
    background:
      linear-gradient(90deg, var(--fw-ink) 2%, rgba(26, 14, 62, .95) 27%, rgba(45, 12, 66, .35) 55%, transparent 80%),
      linear-gradient(0deg, rgba(18, 10, 46, .72), transparent 36%),
      url('/brand/sky.webp') right center / cover;
  }

  .copy {
    padding: var(--space-xl) 0 var(--space-xl) var(--space-xl);
  }

  .stage {
    padding-inline: var(--space-xs) var(--space-xl);
    padding-bottom: var(--space-l);
  }

  .computer {
    width: 84%;
  }
}

@media (forced-colors: active) {
  .copy h2 span { -webkit-text-fill-color: currentColor; }
  .picker input:checked + span { outline: 2px solid Highlight; }
}
</style>
