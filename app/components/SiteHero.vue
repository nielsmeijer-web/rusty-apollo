<script setup lang="ts">
import type { PaginaCollectionItem, SiteCollectionItem } from '@nuxt/content'

defineProps<{ site: SiteCollectionItem, hero: PaginaCollectionItem['hero'] }>()
</script>

<template>
  <header class="hero">
    <h1 class="logo">
      <img :src="site.logo" width="757" height="390" :alt="site.titel">
    </h1>

    <img
      class="photo"
      :src="hero.foto"
      :srcset="`${hero.fotoKlein} 800w, ${hero.foto} 1280w`"
      sizes="(min-width: 940px) 896px, 100vw"
      width="1280"
      height="854"
      fetchpriority="high"
      :alt="hero.fotoOmschrijving"
    >

    <div class="actions">
      <a v-for="kanaal in site.kanalen.filter(k => k.bovenaan)" :key="kanaal.naam" class="button" :href="kanaal.url" target="_blank" rel="noopener">{{ kanaal.naam }}</a>
      <a class="button" href="#boeken">{{ hero.boekKnop }}</a>
    </div>
  </header>
</template>
