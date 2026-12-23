import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

// Shape of every file in /content; also gives the components their types.
export default defineContentConfig({
  collections: {
    site: defineCollection({
      type: 'data',
      source: 'site.yml',
      schema: z.object({
        naam: z.string(),
        url: z.string(),
        titel: z.string(),
        omschrijving: z.string(),
        deelTekst: z.string(),
        deelAfbeelding: z.string(),
        genre: z.string(),
        plaats: z.string(),
        opgericht: z.string(),
        logo: z.string(),
        email: z.string(),
        telefoon: z.string(),
        kanalen: z.array(z.object({
          naam: z.string(),
          url: z.string(),
          bovenaan: z.boolean(),
          onderaan: z.boolean(),
        })),
      }),
    }),

    pagina: defineCollection({
      type: 'data',
      source: 'pagina.yml',
      schema: z.object({
        menu: z.object({
          band: z.string(),
          muziek: z.string(),
          video: z.string(),
          pers: z.string(),
          boeken: z.string(),
        }),
        hero: z.object({
          foto: z.string(),
          fotoKlein: z.string(),
          fotoOmschrijving: z.string(),
          boekKnop: z.string(),
        }),
        band: z.object({ titel: z.string(), tekst: z.string() }),
        muziek: z.object({ titel: z.string(), link: z.string() }),
        video: z.object({ titel: z.string(), link: z.string(), linkUrl: z.string() }),
        pers: z.object({ titel: z.string() }),
        boeken: z.object({
          titel: z.string(),
          mailKnop: z.string(),
          mailOnderwerp: z.string(),
          belKnop: z.string(),
        }),
      }),
    }),

    leden: defineCollection({
      type: 'data',
      source: 'leden/*.yml',
      schema: z.object({ naam: z.string(), rol: z.string(), bio: z.string() }),
    }),

    albums: defineCollection({
      type: 'data',
      source: 'albums/*.yml',
      schema: z.object({
        titel: z.string(),
        jaar: z.number(),
        spotify: z.string(),
        hoes: z.string(),
        hoesOmschrijving: z.string(),
      }),
    }),

    videos: defineCollection({
      type: 'data',
      source: 'videos/*.yml',
      schema: z.object({ titel: z.string(), youtube: z.string(), afbeelding: z.string() }),
    }),

    pers: defineCollection({
      type: 'data',
      source: 'pers/*.yml',
      schema: z.object({ citaat: z.string() }),
    }),
  },
})
