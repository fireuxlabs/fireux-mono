// projects/slap/swiss-alpine-guides/app/utils/site-seo.ts
import { operator } from '../content/operator'

type Page = {
  title: string
  description?: string
  path?: string
  image?: string
  imageWidth?: number
  imageHeight?: number
  service?: { name: string; description: string; path: string }
  items?: { name: string; path: string }[]
}

const origin = 'https://prototype-swiss-alpine-guides.web.app'
const absoluteUrl = (path: string) => new URL(path, origin).href

export function useAlpinePage(input: MaybeRefOrGetter<Page>) {
  const options = computed(() => toValue(input))
  const canonical = computed(() => absoluteUrl(options.value.path ?? '/'))
  const image = computed(() => options.value.image ? absoluteUrl(options.value.image) : undefined)
  useSeoMeta({
    title: () => options.value.title,
    description: () => options.value.description,
    ogTitle: () => options.value.title,
    ogDescription: () => options.value.description,
    ogImage: image,
    ogImageWidth: () => options.value.imageWidth,
    ogImageHeight: () => options.value.imageHeight,
    ogUrl: canonical,
  })
  useHead(() => ({
    htmlAttrs: { lang: 'en' },
    link: [{ rel: 'canonical', href: canonical.value }],
    script: [{
      key: 'alpine-page',
      type: 'application/ld+json',
      textContent: JSON.stringify(pageGraph(options.value, canonical.value, image.value)),
    }],
  }))
}

function pageGraph(options: Page, canonicalUrl: string, image?: string) {
  const business = {
    '@type': 'LocalBusiness', '@id': `${origin}/#organization`, url: origin, name: operator.name,
    telephone: operator.telephone, email: operator.email,
    address: { '@type': 'PostalAddress', streetAddress: operator.streetAddress, postalCode: operator.postalCode, addressLocality: operator.addressLocality, addressCountry: operator.addressCountry },
  }
  const webpage: Record<string, unknown> = {
    '@type': 'WebPage', '@id': `${canonicalUrl}#webpage`, url: canonicalUrl,
    name: options.title, description: options.description, image, inLanguage: 'en',
    publisher: { '@id': business['@id'] },
  }
  const graph: Record<string, unknown>[] = [business, webpage]
  const page = options.service
  if (page) {
    const serviceId = `${canonicalUrl}#service`
    const breadcrumbsId = `${canonicalUrl}#breadcrumbs`
    Object.assign(webpage, { mainEntity: { '@id': serviceId }, breadcrumb: { '@id': breadcrumbsId } })
    graph.push({ '@type': 'Service', '@id': serviceId, name: page.name, description: page.description, url: canonicalUrl, provider: { '@id': `${origin}/#organization` } })
    graph.push({ '@type': 'BreadcrumbList', '@id': breadcrumbsId, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Swiss Alpine Guides', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Activities', item: `${origin}/activities` },
      { '@type': 'ListItem', position: 3, name: page.name, item: canonicalUrl },
    ] })
  } else if (options.items?.length) {
    const listId = `${canonicalUrl}#tours`
    webpage.mainEntity = { '@id': listId }
    graph.push({ '@type': 'ItemList', '@id': listId, itemListElement: options.items.map((tour, index) => ({ '@type': 'ListItem', position: index + 1, name: tour.name, url: absoluteUrl(tour.path) })) })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
