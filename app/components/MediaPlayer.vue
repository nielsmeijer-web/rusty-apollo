<script setup lang="ts">
// Spotify and YouTube load only after a click, so visitors get no third-party
// cookies up front.
const props = defineProps<{
  src: string
  title: string
  label: string
  image: string
  alt: string
  width: number
  height: number
}>()

// Shared by all players: starting one puts the others back to their picture,
// which removes their iframe and so stops the sound.
const active = useState<string | null>('active-player', () => null)
const playing = computed(() => active.value === props.src)
const frame = useTemplateRef<HTMLIFrameElement>('frame')

async function play() {
  active.value = props.src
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
