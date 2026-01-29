import Link from "next/link";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24">
            <h1 className="text-4xl font-bold mb-8">Next.js + NextAuth + Query + Shadcn</h1>
            <div className="flex gap-4">
                <Link href="/dashboard" className="px-4 py-2 bg-primary text-primary-foreground rounded-md">
                    Go to Dashboard
                </Link>
                <Link href="/posts" className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md">
                    View Posts (Query)
                </Link>
                <Link href="/products" className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md">
                    View Products 
                </Link>
            </div>
        </main>
    );
}
