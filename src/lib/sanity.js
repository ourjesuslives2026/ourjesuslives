import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'i3gy38wo',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})

const builder = imageUrlBuilder(client)
export function urlFor(source) {
  return builder.image(source)
}

export async function getUpcomingEvents() {
  const now = new Date().toISOString()
  return client.fetch(
    `*[_type == "event" && date >= $now] | order(date asc) {
      _id, title, date, location, description, image, mobileImage, mapUrl
    }`,
    { now }
  )
}
