import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default async function DashboardPage() {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect("/api/auth/signin")
    }

    return (
        <div className="container mx-auto py-10">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>{session.user?.name?.charAt(0) || "U"}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle>Dashboard</CardTitle>
                            <CardDescription>Protected route example</CardDescription>
                        </div>
                        <Badge className="ml-auto">Active</Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Welcome back,</p>
                        <p className="text-2xl font-bold">{session.user?.name}</p>
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                        <Badge variant="outline">Email</Badge>
                        {session.user?.email}
                    </div>
                    <div className="flex gap-4 pt-4">
                        <Link href="/posts">
                            <Button>View Posts</Button>
                        </Link>
                        <Link href="/products">
                            <Button>View Products</Button>
                        </Link>
                        <Link href="/api/auth/signout">
                            <Button variant="outline">Sign Out</Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
