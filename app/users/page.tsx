import { Suspense } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
// import { cacheTag } from 'next/cache'

interface User {
  id: number
  name: string
  email: string
  username: string
  phone: string
  website: string
  fetchedAt: string
}

import { revalidateTag } from 'next/cache'

async function getUsers(): Promise<User[]> {
  const res = await fetch('http://localhost:3000/api/users?limit=6', {
    next: {
      revalidate: 10,
      tags: ['users-list'],
    },
  })

  if (!res.ok) {
    throw new Error('Failed to fetch users')
  }

  const json = await res.json()
  return json.data
}


function UsersSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

async function UsersList() {
  const users = await getUsers()
console.log('Fetching users at', new Date().toISOString())

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {users.map((user) => (
        <Card key={user.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <CardTitle>{user.name}</CardTitle>
              <Badge variant="outline">#{user.id}</Badge>
              <p className="text-xs text-muted-foreground">
  Fetched at: {user.fetchedAt}
</p>

            </div>
            <CardDescription>@{user.username}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="text-sm text-muted-foreground">{user.phone}</p>
            <Link href={`/users/${user.id}`}>
              <Button size="sm" className="w-full mt-2">
                View Details
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default function UsersPage() {
  return (
    <div className="container mx-auto py-10 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Users</h1>
          <p className="text-muted-foreground">
            Server Cache + ISR + cacheTag Demo
          </p>
          
        </div>
        <Link href="/dashboard">
          <Button variant="outline">Back to Dashboard</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cache Features</CardTitle>
          <CardDescription>
            use cache · revalidate(30s) · cacheTag · Suspense
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Badge>use cache</Badge>
          <Badge variant="secondary">ISR 30s</Badge>
          <Badge variant="outline">Tag: users-list</Badge>
          <Badge>Streaming</Badge>
        </CardContent>
      </Card>

      <Suspense fallback={<UsersSkeleton />}>
        <UsersList />
      </Suspense>
    </div>
  )
}
