import { headers } from 'next/headers'
import { isIP } from 'node:net'
import { ipAddress } from '@vercel/functions'

export interface ClientIpOptions {
  headers?: Headers
  ipHeaders?: string[] | 'auto'
  trustedProxies?: string[]
  disableTracking?: boolean
  devFallback?: string | null
}

const AUTO_IP_HEADERS = [
  'cf-connecting-ip',
  'x-vercel-forwarded-for',
  'x-real-ip',
  'x-forwarded-for',
]

function normalizeIp(raw: string): string | null {
  let value = raw.trim()
  if (!value) return null

  if (value.startsWith('[')) {
    const end = value.indexOf(']')
    value = end !== -1 ? value.slice(1, end) : value
  } else if (
    value.includes('.') &&
    value.indexOf(':') !== -1 &&
    value.indexOf(':') === value.lastIndexOf(':')
  ) {
    value = value.split(':')[0] ?? value
  }

  value = value.replace(/^::ffff:/i, '')
  return isIP(value) ? value : null
}

function parseForwardedList(value: string, trustedProxies: Set<string>): string | null {
  const parts = value
    .split(',')
    .map((part) => normalizeIp(part))
    .filter((ip): ip is string => ip !== null)

  if (parts.length === 0) return null

  if (trustedProxies.size > 0) {
    for (let i = parts.length - 1; i >= 0; i--) {
      if (!trustedProxies.has(parts[i])) return parts[i]
    }
    return null
  }

  return parts[0]
}

export async function getClientIp(options: ClientIpOptions = {}): Promise<string | null> {
  if (options.disableTracking) return null

  if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test') {
    return options.devFallback === undefined ? '127.0.0.1' : options.devFallback
  }

  const h = options.headers ?? (await headers())
  const mode = options.ipHeaders ?? 'auto'
  const trustedProxies = new Set((options.trustedProxies ?? []).map((ip) => ip.trim()))

  if (mode === 'auto') {
    const vercelIp = normalizeIp(ipAddress(h) ?? '')
    if (vercelIp) return vercelIp
  }

  const headerNames = mode === 'auto' ? AUTO_IP_HEADERS : mode

  for (const name of headerNames) {
    const raw = h.get(name)
    if (!raw) continue

    const ip =
      name.toLowerCase() === 'x-forwarded-for'
        ? parseForwardedList(raw, trustedProxies)
        : normalizeIp(raw.split(',')[0] ?? '')

    if (ip) return ip
  }

  return null
}
