import slugify from 'slugify'

export function toSafeSlug(input: string): string {
  const raw = slugify(input, {
    replacement: '-',
    lower: false,
    strict: true,
    trim: false,
    remove: /[!]/g,
  })
  return raw
}