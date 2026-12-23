<script setup lang="ts">
// Files in a folder are shown in the order of their number: 01-, 02-, 03-
const { data } = await useAsyncData('home', async () => {
  const [site, pagina, leden, albums, videos, pers] = await Promise.all([
    queryCollection('site').first(),
    queryCollection('pagina').first(),
    queryCollection('leden').order('stem', 'ASC').all(),
    queryCollection('albums').order('stem', 'ASC').all(),
    queryCollection('videos').order('stem', 'ASC').all(),
    queryCollection('pers').order('stem', 'ASC').all(),
  ])
  if (!site || !pagina) throw createError({ statusCode: 500, statusMessage: 'content/site.yml of content/pagina.yml ontbreekt' })
  return { site, pagina, leden, albums, videos, pers }
})

const site = data.value!.site

useSeoMeta({
  title: site.titel,
  description: site.omschrijving,
  ogType: 'website',
  ogTitle: site.titel,
  ogDescription: site.deelTekst,
  ogImage: site.url + site.deelAfbeelding,
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'MusicGroup',
      'name': site.naam,
      'genre': site.genre,
      'foundingDate': site.opgericht,
      'foundingLocation': site.plaats,
      'url': site.url,
      'sameAs': site.kanalen.filter(k => k.onderaan).map(k => k.url),
    }),
  }],
})
</script>

<template>
  <div v-if="data">
    <a class="skip" href="#band">Naar de inhoud</a>
    <SiteMenu :menu="data.pagina.menu" />
    <SiteHero :site="data.site" :hero="data.pagina.hero" />
    <main>
      <BandSection :band="data.pagina.band" :leden="data.leden" />
      <MusicSection :muziek="data.pagina.muziek" :albums="data.albums" />
      <VideoSection :video="data.pagina.video" :videos="data.videos" />
      <PressSection :pers="data.pagina.pers" :citaten="data.pers" />
    </main>
    <BookingFooter :site="data.site" :boeken="data.pagina.boeken" />
  </div>
</template>
