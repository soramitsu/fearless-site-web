<script setup lang="ts">
const title = 'Open Fearless Wallet for Mac'
const description = 'Approve a TON Connect request in your installed Mac wallet.'
useSeoMeta({ title, description, robots: 'noindex', referrer: 'no-referrer' })

// The router can display JSON punctuation literally after hydration. Form-encode
// the query again for macOS, preserving proof payloads and additional SDK fields.
const appLink = ref('')
onMounted(() => {
  const search = window.location.search
  const params = new URLSearchParams(search)
  const ids = params.getAll('id')
  if (ids.length !== 1 || !/^[a-f0-9]{64}$/i.test(ids[0]!)) return
  if (params.has('r') || params.has('v')) {
    if (params.getAll('v').length !== 1 || params.get('v') !== '2'
        || params.getAll('r').length !== 1 || !params.get('r')) return
  }
  appLink.value = 'fearless-tc://?' + params.toString()
})
</script>

<template>
  <section class="w-narrow px-l pt-3xl mb-xxl text-center">
    <h1 class="mb-m">Fearless Wallet for Mac</h1>
    <template v-if="appLink">
      <p class="mb-m">Open your wallet to review the request, then return to the TON app.</p>
      <Button accent title="Open Fearless Wallet" :href="appLink" target="_self" />
    </template>
    <p v-else>Choose Fearless Wallet for Mac in the TON app’s wallet picker to start a connection.</p>
  </section>
</template>
