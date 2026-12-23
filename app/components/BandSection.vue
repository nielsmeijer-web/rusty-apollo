<script setup lang="ts">
import type { LedenCollectionItem, PaginaCollectionItem } from '@nuxt/content'

defineProps<{ band: PaginaCollectionItem['band'], leden: LedenCollectionItem[] }>()
</script>

<template>
  <section id="band" class="lineup">
    <div class="intro">
      <h2>{{ band.titel }}</h2>
      <p>{{ band.tekst }}</p>
    </div>

    <ul class="members">
      <li v-for="lid in leden" :key="lid.id">
        <h3>{{ lid.naam }}</h3>
        <p class="role">{{ lid.rol }}</p>
        <p>{{ lid.bio }}</p>
      </li>
    </ul>
  </section>
</template>
