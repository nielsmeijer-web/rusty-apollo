<script setup lang="ts">
import type { PaginaCollectionItem, VideosCollectionItem } from '@nuxt/content'

defineProps<{ video: PaginaCollectionItem['video'], videos: VideosCollectionItem[] }>()
</script>

<template>
  <section id="video" class="video">
    <h2>{{ video.titel }}</h2>
    <ul class="videos">
      <li v-for="item in videos" :key="item.id">
        <MediaPlayer
          :src="youtubeEmbed(item.youtube)"
          :title="item.titel"
          :label="`Speel video af: ${item.titel}`"
          :image="item.afbeelding"
          alt=""
          :width="1280"
          :height="720"
        />
        <h3>{{ item.titel }}</h3>
      </li>
    </ul>
    <p><a :href="video.linkUrl" target="_blank" rel="noopener">{{ video.link }}</a></p>
  </section>
</template>
