"use client"

import { useEffect, useRef, useCallback } from 'react'

interface InfiniteScrollOptions {
    threshold?: number // Distance from bottom to trigger (in pixels)
    onLoadMore: () => void
    hasMore: boolean
    loading: boolean
}

/**
 * Custom hook for infinite scroll functionality
 * Uses Intersection Observer API
 * 
 * @param options - Configuration options
 * @returns Ref to attach to the sentinel element
 * 
 * @example
 * const { hasMore, loading, loadMore } = usePagination()
 * const sentinelRef = useInfiniteScroll({
 *   onLoadMore: loadMore,
 *   hasMore,
 *   loading
 * })
 * 
 * return (
 *   <>
 *     {items.map(item => <Item key={item.id} {...item} />)}
 *     <div ref={sentinelRef} />
 *   </>
 * )
 */
export function useInfiniteScroll({
    threshold = 100,
    onLoadMore,
    hasMore,
    loading,
}: InfiniteScrollOptions) {
    const sentinelRef = useRef<HTMLDivElement>(null)

    const handleObserver = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            const target = entries[0]

            if (target.isIntersecting && hasMore && !loading) {
                onLoadMore()
            }
        },
        [hasMore, loading, onLoadMore]
    )

    useEffect(() => {
        const element = sentinelRef.current
        if (!element) return

        const observer = new IntersectionObserver(handleObserver, {
            root: null,
            rootMargin: `${threshold}px`,
            threshold: 0,
        })

        observer.observe(element)

        return () => {
            if (element) {
                observer.unobserve(element)
            }
        }
    }, [handleObserver, threshold])

    return sentinelRef
}
