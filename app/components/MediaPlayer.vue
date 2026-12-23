<script setup lang="ts">
// Spotify and YouTube load only after a click, so visitors get no third-party
// cookies up front.
defineProps<{
  src: string
  title: string
  label: string
  image: string
  alt: string
  width: number
  height: number
}>()

const playing = ref(false)
const frame = useTemplateRef<HTMLIFrameElement>('frame')

async function play() {
  playing.value = true
  await nextTick()
  frame.value?.focus()
}
</script>

<template>
  <div class="player">
    <iframe
      v-if="playing"
      ref="frame"
      :src="src"
      :title="title"
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"
    />
    <button v-else type="button" :aria-label="label" @click="play">
      <img :src="image" :width="width" :height="height" loading="lazy" :alt="alt">
      <span class="play" />
    </button>
  </div>
</template>
