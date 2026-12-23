# Rusty Apollo

Website van bluesband Rusty Apollo. Gemaakt met [Nuxt](https://nuxt.com) en [Nuxt Content](https://content.nuxt.com).

## Starten

Vereist Node 22.22.3 of nieuwer.

```bash
npm install
npm run dev        # http://localhost:3000, ververst bij elke wijziging
npm run generate   # maakt de site klaar voor hosting in .output/public
```

`.output/public` bevat gewone bestanden en kan op elke webhosting, in de hoofdmap van het domein.

## Teksten aanpassen

Alle inhoud staat in `content/`, los van de code.

| Bestand | Inhoud |
| --- | --- |
| `site.yml` | Mailadres, telefoon, Spotify/Facebook/Instagram/YouTube, tekst voor Google |
| `pagina.yml` | Menu, koppen, intro, knoppen, bandfoto |
| `leden/` | Eén bestand per bandlid |
| `albums/` | Eén bestand per album, met Spotify-link |
| `videos/` | Eén bestand per video, met YouTube-link; de eerste staat groot |
| `pers/` | Eén bestand per citaat; het eerste staat groot |

Het nummer vooraan de bestandsnaam bepaalt de volgorde. Iets toevoegen: kopieer een bestaand bestand, geef het een nieuw nummer en pas de inhoud aan. Afbeeldingen gaan in `public/images/`.

Na een wijziging opnieuw `npm run generate` draaien en `.output/public` uploaden.

## Ontwerp

`ontwerp/` bevat het oorspronkelijke HTML-ontwerp en de screenshots. De site gebruikt die map niet.
