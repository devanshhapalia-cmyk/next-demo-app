"use client"

import { useState, useEffect, useCallback } from 'react'

interface FetchState<T> {
    data: T | null
    loading: boolean
    error: Error | null
}

interface FetchOptions {
    cache?: boolean
    cacheDuration?: number // in milliseconds
}

// Simple in-memory cache
const cache = new Map<string, { data: any; timestamp: number }>()

/**
 * Custom fetch hook with caching support
 * 
 * @param url - URL to fetch from
 * @param options - Fetch options including cache settings
 * @returns Object with data, loading, error, and refetch function
 * 
 * @example
 * const { data, loading, error, refetch } = useFetch('/api/users', {
 *   cache: true,
 *   cacheDuration: 60000 // 1 minute
 * })
 */
export function useFetch<T = any>(
    url: string | null,
    options: FetchOptions = {}
): FetchState<T> & { refetch: () => void } {
    const { cache: enableCache = true, cacheDuration = 60000 } = options

    const [state, setState] = useState<FetchState<T>>({
        data: null,
        loading: false,
        error: null,
    })

    const fetchData = useCallback(async () => {
        if (!url) return

        // Check cache first
        if (enableCache) {
            const cached = cache.get(url)
            if (cached && Date.now() - cached.timestamp < cacheDuration) {
                setState({ data: cached.data, loading: false, error: null })
                return
            }
        }

        setState(prev => ({ ...prev, loading: true, error: null }))

        try {
            const response = await fetch(url)

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            const data = await response.json()

            // Update cache
            if (enableCache) {
                cache.set(url, { data, timestamp: Date.now() })
            }

            setState({ data, loading: false, error: null })
        } catch (error) {
            setState({
                data: null,
                loading: false,
                error: error instanceof Error ? error : new Error('Unknown error'),
            })
        }
    }, [url, enableCache, cacheDuration])

    useEffect(() => {
        fetchData()
    }, [fetchData])

    return { ...state, refetch: fetchData }
}

/**
 * Clear the fetch cache for a specific URL or all URLs
 * 
 * @param url - Optional URL to clear. If not provided, clears all cache
 */
export function clearFetchCache(url?: string) {
    if (url) {
        cache.delete(url)
    } else {
        cache.clear()
    }
}
