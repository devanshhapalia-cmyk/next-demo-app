'use server'

import { cacheTag } from 'next/cache'

export async function getUsers() {
  'use cache'

  const res = await fetch('http://localhost:3000/api/users', {
    next: { revalidate: 60 },
  })

  const data = await res.json()

  cacheTag('users')
  cacheTag(...data.data.map((u: any) => `user-${u.id}`))

  return data.data
}
