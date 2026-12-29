// packages/ecosystem/fireux-misebox/app/utils/publishedMenuLink.ts
// The venue publishes a complete customer link. Never infer the Kitchen from an App or Place ID.
export function publishedMenuLink(url: unknown) {
  if (typeof url === 'string' && /^https:\/\/misebox\.app\/menu\/[\w-]+\/[\w-]+$/.test(url)) return url
}
