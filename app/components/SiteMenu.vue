<script setup lang="ts">
import type { PaginaCollectionItem } from '@nuxt/content'

defineProps<{ menu: PaginaCollectionItem['menu'] }>()
</script>

<template>
  <nav class="menu" aria-label="Hoofdmenu">
    <a href="#band">{{ menu.band }}</a>
    <a href="#muziek">{{ menu.muziek }}</a>
    <a href="#video">{{ menu.video }}</a>
    <a href="#pers">{{ menu.pers }}</a>
    <a href="#boeken">{{ menu.boeken }}</a>
  </nav>
</template>
