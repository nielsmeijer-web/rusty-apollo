/** https://open.spotify.com/album/ID becomes the address of its embedded player */
export const spotifyEmbed = (url: string) =>
  url.replace(/open\.spotify\.com\/(?:intl-\w+\/)?album\//, 'open.spotify.com/embed/album/')

/** Accepts youtube.com/watch?v=ID, youtu.be/ID, /shorts/ID and /embed/ID */
export const youtubeEmbed = (url: string) => {
  const id = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1]
  if (!id) throw new Error(`Geen geldige YouTube-link: ${url}`)
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
}

/** "06 180 196 86" becomes "tel:+31618019686" */
export const telHref = (phone: string) =>
  `tel:${phone.replace(/[^\d+]/g, '').replace(/^0(?!0)/, '+31')}`
