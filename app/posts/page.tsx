    // "use client"

    // import { useQuery } from "@tanstack/react-query"
    // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
    // import { Button } from "@/components/ui/button"
    // import { Skeleton } from "@/components/ui/skeleton"
    // import { Badge } from "@/components/ui/badge"
    // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
    // import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
    // import { useToast } from "@/hooks/use-toast"
    // import Link from "next/link"

    // interface Post {
    //     id: number
    //     userId: number
    //     title: string
    //     body: string
    //     fetchedAt: string
    // }

    // async function getPosts() {
    //     const res = await fetch('https://jsonplaceholder.typicode.com/posts',{
    //         next: { revalidate: 10 },
    //         tags: ['product-list'],
    //     })
    //     if (!res.ok) {
    //         throw new Error('Failed to fetch posts')
    //     }
    //     return res.json()
    // }

    // function PostSkeleton() {
    //     return (
    //         <Card className="h-full">
    //             <CardHeader>
    //                 <Skeleton className="h-6 w-3/4" />
    //             </CardHeader>
    //             <CardContent className="space-y-2">
    //                 <Skeleton className="h-4 w-full" />
    //                 <Skeleton className="h-4 w-full" />
    //                 <Skeleton className="h-4 w-2/3" />
    //             </CardContent>
    //         </Card>
    //     )
    // }

    // export default function PostsPage() {
    //     const { toast } = useToast()
    //     const { data: posts, isLoading, error } = useQuery<Post[]>({
    //         queryKey: ['posts'],
    //         queryFn: getPosts,
    //     })

    //     const handleLike = (postId: number) => {
    //         toast({
    //             title: "Post Liked! ❤️",
    //             description: `You liked post #${postId}`,
    //         })
    //     }

    //     if (error) return (
    //         <div className="p-10 text-center">
    //             <p className="text-red-500 mb-4">Error loading posts</p>
    //             <Button onClick={() => window.location.reload()}>Retry</Button>
    //         </div>
    //     )

    //     return (
    //         <div className="container mx-auto py-10 space-y-6">
    //             <div className="flex items-center justify-between">
    //                 <div className="flex items-center gap-4">
    //                     <Avatar>
    //                         <AvatarImage src="https://github.com/shadcn.png" />
    //                         <AvatarFallback>AD</AvatarFallback>
    //                     </Avatar>
    //                     <div>
    //                         <h1 className="text-3xl font-bold">Latest Posts</h1>
    //                         <p className="text-muted-foreground">Fetched using TanStack Query</p>
    //                     </div>
    //                 </div>
    //                 <div className="flex gap-2">
    //                     <Dialog>
    //                         <DialogTrigger asChild>
    //                             <Button variant="outline">About</Button>
    //                         </DialogTrigger>
    //                         <DialogContent>
    //                             <DialogHeader>
    //                                 <DialogTitle>About This Page</DialogTitle>
    //                                 <DialogDescription>
    //                                     This page demonstrates TanStack Query for data fetching and multiple Shadcn UI components.
    //                                 </DialogDescription>
    //                             </DialogHeader>
    //                             <div className="space-y-2">
    //                                 <p className="text-sm">Components used:</p>
    //                                 <div className="flex flex-wrap gap-2">
    //                                     <Badge>Card</Badge>
    //                                     <Badge variant="secondary">Button</Badge>
    //                                     <Badge variant="outline">Dialog</Badge>
    //                                     <Badge>Avatar</Badge>
    //                                     <Badge variant="secondary">Badge</Badge>
    //                                     <Badge variant="outline">Skeleton</Badge>
    //                                     <Badge>Toast</Badge>
    //                                 </div>
    //                             </div>
    //                             <DialogFooter>
    //                                 <Button type="button">Got it!</Button>
    //                             </DialogFooter>
    //                         </DialogContent>
    //                     </Dialog>
    //                     <Link href="/dashboard">
    //                         <Button variant="outline">Back to Dashboard</Button>
    //                     </Link>
    //                 </div>
    //             </div>

    //             {isLoading ? (
    //                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    //                     {[...Array(9)].map((_, i) => (
    //                         <PostSkeleton key={i} />
    //                     ))}
    //                 </div>
    //             ) : (
    //                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    //                     {posts?.slice(0, 9).map((post) => (
    //                         <Card key={post.id} className="h-full flex flex-col">
    //                             <CardHeader>
    //                                 <div className="flex items-start justify-between gap-2">
    //                                     <CardTitle className="line-clamp-2 flex-1">{post.title}</CardTitle>
    //                                     <Badge variant="secondary">#{post.id}</Badge>
    //                                 </div>
    //                                 <CardDescription>User {post.userId}</CardDescription>
    //                             </CardHeader>
    //                             <CardContent className="flex-1 flex flex-col justify-between">
    //                                 <p className="text-muted-foreground line-clamp-3 mb-4">{post.body}</p>
    //                                 <div className="flex gap-2">
    //                                     <Button
    //                                         size="sm"
    //                                         variant="outline"
    //                                         onClick={() => handleLike(post.id)}
    //                                     >
    //                                         Like
    //                                     </Button>
    //                                     <Dialog>
    //                                         <DialogTrigger asChild>
    //                                             <Button size="sm">Read More</Button>
    //                                         </DialogTrigger>
    //                                         <DialogContent>
    //                                             <DialogHeader>
    //                                                 <DialogTitle>{post.title}</DialogTitle>
    //                                                 <DialogDescription>Post #{post.id} by User {post.userId}</DialogDescription>
    //                                             </DialogHeader>
    //                                             <p className="text-sm">{post.body}</p>
    //                                         </DialogContent>
    //                                     </Dialog>
    //                                 </div>
    //                             </CardContent>
    //                         </Card>
    //                     ))}
    //                 </div>
    //             )}
    //         </div>
    //     )
    // }
import PostsClient from '@/components/PostsClient'
import { revalidateTag } from 'next/cache'

interface Post {
  id: number
  userId: number
  title: string
  body: string
  fetchedAt: string
}

// Server-side fetch with ISR + cacheTag
async function getPosts(): Promise<Post[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    next: { revalidate: 10, tags: ['posts-list'] }, // 10s ISR + cache tag
  })

  if (!res.ok) throw new Error('Failed to fetch posts')

  const data = await res.json()

  // Include fetchedAt inside the fetch itself so it's cached
  const fetchedAt = new Date().toISOString()
  return data.map((post: any) => ({
    ...post,
    fetchedAt
  }))
}

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <div className="container mx-auto py-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Latest Posts (Server Cache + ISR)</h1>
        <p className="text-muted-foreground">
          Fetched at: {posts[0]?.fetchedAt} {/* This proves caching */}
        </p>
      </div>

      <PostsClient posts={posts.slice(0, 9)} />
    </div>
  )
}
