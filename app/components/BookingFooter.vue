<script setup lang="ts">
import type { PaginaCollectionItem, SiteCollectionItem } from '@nuxt/content'

defineProps<{ site: SiteCollectionItem, boeken: PaginaCollectionItem['boeken'] }>()
</script>

<template>
  <footer id="boeken" class="book">
    <h2>{{ boeken.titel }}</h2>
    <div class="contact">
      <a class="button" :href="`mailto:${site.email}?subject=${encodeURIComponent(boeken.mailOnderwerp)}`">{{ boeken.mailKnop }}</a>
      <a class="button line" :href="telHref(site.telefoon)">{{ boeken.belKnop }} {{ site.telefoon }}</a>
    </div>
    <ul class="links">
      <li v-for="kanaal in site.kanalen.filter(k => k.onderaan)" :key="kanaal.naam">
        <a :href="kanaal.url" target="_blank" rel="noopener">{{ kanaal.naam }}</a>
      </li>
    </ul>
    <img class="endlogo" :src="site.logo" width="757" height="390" loading="lazy" alt="">
  </footer>
</template>
