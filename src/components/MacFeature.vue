<script setup lang="ts">
import { macAppUrl } from '~/lib/appLinks'

const screens = [
  { label: 'Portfolio', file: 'mac-wallet', alt: 'Fearless Wallet on Mac showing portfolio balances, allocation, and recent activity' },
  { label: 'Assets', file: 'mac-assets', alt: 'Mac wallet asset table with Polkadot selected and its balance shown in the inspector' },
  { label: 'Send review', file: 'mac-send-review', alt: 'Mac transfer review showing the recipient, network, and fee for a sample DOT transfer' },
]
const selected = ref(screens[0]!)
</script>

<template>
  <section id="mac" class="w px-3xs" aria-labelledby="mac-title">
    <div class="feature lit rounded-s">
      <ShikibanMarks />
      <div class="copy">
        <h2 id="mac-title" class="mb-s">Fearless Wallet <span>for Mac</span></h2>
        <p class="text-s mb-m">
          Explore your portfolio, inspect a balance, and send DOT or ETH from your desktop.
          Approve transfers with Touch ID on supported Macs.
        </p>
        <Button :href="macAppUrl" title="Get it on the Mac App Store" icon="appstore" accent />
        <p class="requirement mt-xs">Requires macOS 14 Sonoma or later.</p>
      </div>
      <div class="stage">
        <div class="sun"><ShikibanSolar :groups="['ring', 'hexagram', 'ray']" /></div>
        <div v-reveal class="computer">
          <div class="display">
            <img id="mac-preview" :src="`/features/${selected.file}.webp`" :alt="selected.alt"
              width="1286" height="804" loading="lazy" decoding="async" />
          </div>
          <div class="base" aria-hidden="true"></div>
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

/* Let the sunset illuminate the display while the copy stays on ink. */
.feature::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, var(--fw-ink) 0%, rgba(26, 14, 62, .92) 33%, rgba(58, 16, 96, .14) 68%, rgba(18, 10, 46, .75) 100%),
    url('/brand/sky.webp') center bottom / auto 75% no-repeat;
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

.sun {
  position: absolute;
  pointer-events: none;
  z-index: -1;
  width: 91%;
  aspect-ratio: 1;
  left: 50%;
  top: 43%;
  transform: translate(-50%, -50%);
  opacity: .72;
}

.computer {
  position: relative;
  filter: drop-shadow(0 1.8rem 1.6rem rgba(12, 4, 27, .65));
}

.display {
  margin: 0 auto;
  width: 88%;
  padding: 1.25% 1.25% 1.8%;
  border: 1px solid #bda7b9;
  border-radius: 2.4% 2.4% 1% 1% / 4% 4% 2% 2%;
  background: #160f1e;
  box-shadow: inset 0 1px 2px #79667d;
}

.display img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: .4rem;
}

.base {
  position: relative;
  height: clamp(.8rem, 1vw, 1.5rem);
  border-radius: 2px 2px 8% 8% / 12% 12% 88% 88%;
  background: linear-gradient(180deg, #eee1e5 0%, #b7a8b8 28%, #746779 60%, #392b43 100%);
}

.base::before {
  content: '';
  display: block;
  margin: auto;
  width: 14%;
  height: 43%;
  border-radius: 0 0 1rem 1rem;
  background: #665668;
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

:global(.js) .picker {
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

@media (min-width: 800px) {
  .feature {
    grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr);
  }

  .feature::before {
    background:
      linear-gradient(90deg, var(--fw-ink) 2%, rgba(26, 14, 62, .95) 27%, rgba(45, 12, 66, .35) 55%, transparent 80%),
      linear-gradient(0deg, rgba(18, 10, 46, .72), transparent 36%),
      url('/brand/sky.webp') right center / cover;
  }

  .copy {
    padding: var(--space-xl) 0 var(--space-xl) var(--space-xl);
  }

  .stage {
    padding-inline: var(--space-xs) var(--space-m);
    padding-bottom: var(--space-l);
  }

  .computer {
    rotate: -2deg;
  }
}

@media (min-width: 800px) and (hover: hover) and (prefers-reduced-motion: no-preference) {
  .computer {
    transition: rotate var(--d-510) var(--ease-settle);
  }

  .stage:hover .computer,
  .stage:focus-within .computer {
    rotate: 0deg;
  }
}

@media (forced-colors: active) {
  .copy h2 span { -webkit-text-fill-color: currentColor; }
  .picker input:checked + span { outline: 2px solid Highlight; }
}
</style>
