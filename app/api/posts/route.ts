import { NextResponse } from 'next/server'

let cachedPosts: any[] | null = null
let lastFetched: string | null = null

export async function GET() {
  if (!cachedPosts) {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await res.json()
    lastFetched = new Date().toISOString()
    cachedPosts = data.map((post: any) => ({ ...post, fetchedAt: lastFetched }))
  }

  return NextResponse.json(cachedPosts)
}
