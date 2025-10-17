import { safeFetchJSON } from '@/shared/lib/http/safeFetch'

const API = process.env.NEXT_PUBLIC_BACKAND_API

export interface SeoMetaResponse {
  title: string
  meta_title: string
  meta_description: string
  meta_keywords: string
}

function createSeoFallback(key: string): SeoMetaResponse {
  const human = key ? key.charAt(0).toUpperCase() + key.slice(1).replace(/-/g, ' ') : 'Page'
  return {
    title: human,
    meta_title: human,
    meta_description: `Default meta description for ${key}`,
    meta_keywords: key,
  }
}

export async function fetchSeoMeta(key: string): Promise<SeoMetaResponse> {
  try {
    if (!API) throw new Error('NEXT_PUBLIC_BACKAND_API env not set')

    const url = `${API}/backend/seo/${encodeURIComponent(key)}/`
    const data = await safeFetchJSON<SeoMetaResponse>(url, {
      next: { revalidate: 60 },
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      timeoutMs: 8000,
      expectedContentType: 'application/json',
    })

    // Швидка валідація структури відповіді
    if (
      !data ||
      typeof data !== 'object' ||
      typeof data.title !== 'string' ||
      typeof data.meta_title !== 'string' ||
      typeof data.meta_description !== 'string' ||
      typeof data.meta_keywords !== 'string'
    ) {
      throw new Error('Invalid response structure')
    }

    return data
  } catch (error) {
    console.warn(`Failed to fetch SEO meta for key "${key}":`, error)
    // Повертаємо безпечний фолубек, щоб сторінка не падала
    return createSeoFallback(key)
  }
}
