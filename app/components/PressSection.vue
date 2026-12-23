<script setup lang="ts">
import type { PaginaCollectionItem, PersCollectionItem } from '@nuxt/content'

defineProps<{ pers: PaginaCollectionItem['pers'], citaten: PersCollectionItem[] }>()
</script>

<template>
  <section id="pers" class="press">
    <h2>{{ pers.titel }}</h2>
    <blockquote v-for="item in citaten.slice(0, 1)" :key="item.id" class="lead">
      <p>{{ item.citaat }}</p>
    </blockquote>
    <div class="more">
      <blockquote v-for="item in citaten.slice(1)" :key="item.id">
        <p>{{ item.citaat }}</p>
      </blockquote>
    </div>
  </section>
</template>
