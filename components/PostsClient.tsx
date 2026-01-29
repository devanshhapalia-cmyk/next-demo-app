'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

interface Post {
  id: number
  userId: number
  title: string
  body: string
  fetchedAt: string
}

export default function PostsClient({ posts }: { posts: Post[] }) {
  const { toast } = useToast()

  const handleLike = (postId: number) => {
    toast({
      title: "Post Liked! ❤️",
      description: `You liked post #${postId}`,
    })
  }

  function PostSkeleton() {
    return (
      <Card className="h-full">
        <CardHeader>
          <Skeleton className="h-6 w-3/4" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </CardContent>
      </Card>
    )
  }

  if (!posts) return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(9)].map((_, i) => <PostSkeleton key={i} />)}
    </div>
  )

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Card key={post.id} className="h-full flex flex-col">
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="line-clamp-2 flex-1">{post.title}</CardTitle>
              <Badge variant="secondary">#{post.id}</Badge>
            </div>
            <CardDescription>User {post.userId}</CardDescription>
            <p className="text-xs text-muted-foreground">Fetched at: {post.fetchedAt}</p>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            <p className="text-muted-foreground line-clamp-3 mb-4">{post.body}</p>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleLike(post.id)}
              >
                Like
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm">Read More</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{post.title}</DialogTitle>
                    <DialogDescription>Post #{post.id} by User {post.userId}</DialogDescription>
                  </DialogHeader>
                  <p className="text-sm">{post.body}</p>
                  <DialogFooter>
                    <Button type="button">Close</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
