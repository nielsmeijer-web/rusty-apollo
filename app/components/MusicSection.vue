<script setup lang="ts">
import type { AlbumsCollectionItem, PaginaCollectionItem } from '@nuxt/content'

defineProps<{ muziek: PaginaCollectionItem['muziek'], albums: AlbumsCollectionItem[] }>()
</script>

<template>
  <section id="muziek" class="music">
    <h2>{{ muziek.titel }}</h2>
    <ul class="albums">
      <li v-for="album in albums" :key="album.id">
        <MediaPlayer
          :src="spotifyEmbed(album.spotify)"
          :title="`${album.titel} op Spotify`"
          :label="`Speel ${album.titel} af`"
          :image="album.hoes"
          :alt="album.hoesOmschrijving"
          :width="640"
          :height="640"
        />
        <h3>{{ album.titel }}</h3>
        <p>{{ album.jaar }}. <a :href="album.spotify" target="_blank" rel="noopener">{{ muziek.link }}</a></p>
      </li>
    </ul>
  </section>
</template>
