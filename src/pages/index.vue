<script setup lang="ts">
import { macAppUrl } from '~/lib/appLinks'

const title = 'Fearless Wallet The DeFi Crypto Wallet for Multi-Chain Future',
  description =
    'Fearless Wallet is an open-source self-custody wallet for Mac, iOS, Android, and Chrome. One Universal Wallet phrase restores accounts on each app’s supported networks.',
  keywords =
    'crypto wallet apps, wallet app, wallet web, browser wallet, crypto wallet, blockchain wallet app, bitcoin wallet, solana wallet, ton wallet, SORA Nexus wallet'

useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description
})

useHead({
  meta: [{ name: 'keywords', content: keywords }],
  // The crow's poster is the hero's largest picture: fetch it first.
  link: [{ rel: 'preload', as: 'image', href: '/brand/crow-poster.webp', type: 'image/webp', fetchpriority: 'high' }]
})

useSchemaOrg([
  defineWebPage({
    inLanguage: "en-US",
    name: title,
    description: description
  }),
  {
    "@type": "SoftwareApplication",
    name: "Fearless Wallet",
    applicationCategory: "FinanceApplication",
    operatingSystem: "macOS, iOS, Android, Chrome",
    downloadUrl: "https://fearlesswallet.io/download",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    }
  }
])
</script>

<template>
  <HeroSection class="pb-xl" />
  <section id="mac" aria-labelledby="mac-title" class="w px-3xs mb-xxl">
    <div v-reveal class="mac-feature bg-block lit rounded-s">
      <div>
        <h2 id="mac-title" class="text-xl mb-s">Fearless Wallet <span class="color-gold">for Mac</span></h2>
        <p class="text-s color-secondary mb-m">
          Sort your assets by balance and send DOT or ETH from your desktop. Approve transfers with Touch ID
          on supported Macs.
        </p>
        <Button :href="macAppUrl" title="Get it on the Mac App Store" icon="appstore" accent />
        <p class="text-xs color-secondary mt-xs">Requires macOS 14 Sonoma or later.</p>
      </div>
      <img class="mac-screenshot" src="/features/mac-wallet.webp" width="1286" height="804"
        alt="Fearless Wallet on Mac showing the portfolio sidebar and asset balances" loading="lazy" decoding="async" />
    </div>
  </section>
  <NetworkSection class="mb-xxl" />
  <FeaturesSection class="mb-3xl" />
  <section class="w px-3xs mb-3xl">
    <div v-reveal class="rounded-s bg-block lit o-hidden px-l py-xxl universal">
      <ShikibanLattice />
      <ShikibanMarks />
      <div class="tunnel">
        <ShikibanGates />
      </div>
      <h2 class="text-xl mb-s">
        One <span class="color-gold">Universal Wallet</span> for the supported ecosystems
      </h2>
      <p class="text-s color-secondary mb-l">
        Create or import one recovery phrase and use it on Mac, iOS, Android, and in the browser extension for the networks
        each supports. The wallet roadmap covers Bitcoin, Solana, TON, EVM, Polkadot/Substrate, and SORA Nexus/Taira accounts with open-source wallet core code.
      </p>
      <ul class="ecosystems text-s color-secondary">
        <li>Bitcoin native SegWit accounts for BTC receive, send, balance, and history.</li>
        <li>Solana accounts, SPL Token visibility, and browser-extension dApp connection support.</li>
        <li>TON accounts on iOS, Android, and in the browser extension, with TON Connect for TON apps on iOS and Android.</li>
        <li>SORA Nexus and Taira accounts: Taira testnet now, Nexus mainnet transfers once they are enabled.</li>
      </ul>
    </div>
  </section>
  <BannerSection title="Earn with Staking"
    description="Stake DOT on Polkadot Asset Hub and KSM on Kusama Asset Hub in the iOS and Android apps, earn rewards, and help secure the networks." :img="{
      src: '/features/stake.svg',
      alt: 'Staking'
    }" class="mb-3xl" />
  <BenefitsSection class="mb-3xl" />
  <ManifestSection class="mb-3xl" />
</template>

<style scoped>
#mac {
  scroll-margin-top: var(--space-xxl);
}

.mac-feature {
  display: grid;
  gap: var(--space-l);
  align-items: center;
  padding: var(--space-l);
}

.mac-screenshot {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--space-3xs);
}

@media (min-width: 800px) {
  .mac-feature {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    padding: var(--space-xl);
  }
}

.universal {
  position: relative;
}

.universal>h2,
.universal>p,
.universal>ul {
  position: relative;
  z-index: 1;
  max-width: 82rem;
}

/* The launch's gates, seen from the side of the card: scrolling the page
   moves the camera through them. */
.tunnel {
  position: absolute;
  right: -12rem;
  top: 50%;
  width: 62rem;
  aspect-ratio: 1;
  transform: translateY(-50%);
  opacity: 0.5;
  pointer-events: none;
}

.ecosystems {
  display: grid;
  gap: var(--space-xs);
  list-style: none;
  padding: 0;
}

.ecosystems li {
  position: relative;
  padding-left: 2.4rem;
}

.ecosystems li::before {
  content: '';
  position: absolute;
  left: 0.2rem;
  top: 0.55em;
  width: 0.9rem;
  height: 0.9rem;
  border-radius: 50%;
  background-color: var(--fw-gold);
  box-shadow: 0 0 1rem rgba(255, 194, 74, 0.7);
}

@media (max-width: 799px) {
  .tunnel {
    right: -26rem;
    opacity: 0.28;
  }
}

@media (min-width: 800px) {
  .ecosystems {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
