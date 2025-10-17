/*
 * Безпечний обгортник для fetch з timeout, перевіркою Content-Type та детальними помилками
 */

export interface SafeFetchOptions extends RequestInit {
  timeoutMs?: number
  expectedContentType?: string // e.g. 'application/json'
  // Next.js specific fetch options
  next?: {
    revalidate?: number | false
    tags?: string[]
  }
}

export class HttpError extends Error {
  public readonly status: number
  public readonly statusText: string
  public readonly url: string
  constructor(message: string, init: { status: number; statusText: string; url: string }) {
    super(message)
    this.name = 'HttpError'
    this.status = init.status
    this.statusText = init.statusText
    this.url = init.url
  }
}

export function isProbablyJSONContentType(contentType: string | null): boolean {
  return Boolean(contentType && contentType.toLowerCase().includes('application/json'))
}

export async function safeFetchJSON<T>(url: string, options: SafeFetchOptions = {}): Promise<T> {
  const { timeoutMs = 10000, expectedContentType = 'application/json', ...init } = options

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, { ...init, signal: controller.signal })

    if (!response.ok) {
      const statusText = response.statusText || 'Unknown error'
      // Спробуємо прочитати текст помилки без крешу
      let bodySnippet = ''
      try {
        const text = await response.text()
        bodySnippet = text.slice(0, 256)
      } catch {}

      throw new HttpError(
        `HTTP ${response.status}: ${statusText}${bodySnippet ? ` — ${bodySnippet}` : ''}`,
        { status: response.status, statusText, url }
      )
    }

    const contentType = response.headers.get('content-type')
    if (expectedContentType && !isProbablyJSONContentType(contentType)) {
      // Пробуємо прочитати тіло для діагностики
      let preview = ''
      try {
        preview = (await response.text()).slice(0, 256)
      } catch {}
      throw new Error(
        `Unexpected content-type. Expected ${expectedContentType}, got ${contentType || 'unknown'}${
          preview ? ` — ${preview}` : ''
        }`
      )
    }

    try {
      // Типізоване JSON-парсення
      const data = (await response.json()) as T
      return data
    } catch (e) {
      throw new Error('Failed to parse JSON response')
    }
  } catch (error) {
    if ((error as Error).name === 'AbortError') {
      throw new Error('Request timeout')
    }
    throw error
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function tryFetchJSON<T>(
  url: string,
  options: SafeFetchOptions = {}
): Promise<{ ok: true; data: T } | { ok: false; error: Error }> {
  try {
    const data = await safeFetchJSON<T>(url, options)
    return { ok: true, data }
  } catch (error) {
    return { ok: false, error: error as Error }
  }
}
