<script setup lang="ts">
import { restingCoins } from '~/lib/networkCoins'

const props = defineProps<{ icons: string[] }>()
const field = ref<HTMLElement>()
const size = shallowRef({ width: 0, height: 0 })
const coins = computed(() => restingCoins(props.icons.length, size.value.width, size.value.height))
let observer: ResizeObserver | undefined

onMounted(() => {
  if (!field.value) return
  observer = new ResizeObserver(([entry]) => {
    if (entry) size.value = entry.contentRect
  })
  observer.observe(field.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="field" class="still" aria-hidden="true">
    <img v-for="(coin, index) in coins" :key="icons[index]" :src="icons[index]" alt=""
      :style="{
        left: (coin.x - coin.radius) + 'px',
        bottom: (coin.y - coin.radius) + 'px',
        width: (2 * coin.radius) + 'px'
      }" />
  </div>
</template>

<style scoped>
.still {
  height: 100%;
  position: relative;
  pointer-events: none;
}

.still img {
  position: absolute;
  aspect-ratio: 1;
  object-fit: contain;
}
</style>
