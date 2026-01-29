'use server'

import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

export async function POST() {
  revalidateTag('users')
  revalidateTag('user-1')
// revalidateTag('posts-list') 
  return NextResponse.json({ revalidated: true })
}
