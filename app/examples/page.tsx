"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebounce } from "@/hooks/use-debounce";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useFetch } from "@/hooks/use-fetch";
import Link from "next/link";

export default function ExamplesPage() {
  // useDebounce example
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);

  // useLocalStorage example
  const [count, setCount] = useLocalStorage("example-count", 0);
  const [theme, setTheme] = useLocalStorage<"light" | "dark">(
    "example-theme",
    "light",
  );

  // useFetch example
  const { data, loading, error, refetch } = useFetch<any>(
    "https://jsonplaceholder.typicode.com/posts/1",
    { cache: true, cacheDuration: 30000 },
  );

  return (
    <div className="container mx-auto py-10 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Custom Hooks Examples</h1>
          <p className="text-muted-foreground">
            Interactive demonstrations of all custom hooks
          </p>
        </div>
        <Link href="/dashboard">
          <Button variant="outline">Back to Dashboard</Button>
        </Link>
      </div>

      {/* useDebounce Example */}
      <Card>
        <CardHeader>
          <CardTitle>useDebounce Hook</CardTitle>
          <CardDescription>
            Delays value updates until user stops typing
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Input
              placeholder="Type something..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Badge variant="outline" className="mb-2">
                Immediate Value
              </Badge>
              <p className="text-sm font-mono bg-muted p-2 rounded">
                {searchTerm || "(empty)"}
              </p>
            </div>
            <div>
              <Badge className="mb-2">Debounced Value (500ms)</Badge>
              <p className="text-sm font-mono bg-muted p-2 rounded">
                {debouncedSearch || "(empty)"}
              </p>
            </div>
          </div>
          <pre className="bg-muted p-4 rounded text-xs overflow-x-auto">
            {`const [search, setSearch] = useState("")
const debouncedSearch = useDebounce(search, 500)

// debouncedSearch only updates 500ms after typing stops`}
          </pre>
        </CardContent>
      </Card>

      {/* useLocalStorage Example */}
      <Card>
        <CardHeader>
          <CardTitle>useLocalStorage Hook</CardTitle>
          <CardDescription>
            Persists state across page refreshes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Badge variant="outline" className="mb-2">
                Counter (persisted)
              </Badge>
              <div className="flex items-center gap-2">
                <Button onClick={() => setCount(count - 1)} variant="outline">
                  -
                </Button>
                <span className="text-2xl font-bold w-16 text-center">
                  {count}
                </span>
                <Button onClick={() => setCount(count + 1)}>+</Button>
                <Button
                  onClick={() => setCount(0)}
                  variant="destructive"
                  size="sm"
                >
                  Reset
                </Button>
              </div>
            </div>
            <div className="flex-1">
              <Badge variant="outline" className="mb-2">
                Theme (persisted)
              </Badge>
              <div className="flex gap-2">
                <Button
                  variant={theme === "light" ? "default" : "outline"}
                  onClick={() => setTheme("light")}
                >
                  Light
                </Button>
                <Button
                  variant={theme === "dark" ? "default" : "outline"}
                  onClick={() => setTheme("dark")}
                >
                  Dark
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Current: {theme}
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            💡 Refresh the page - your values will persist!
          </p>
          <pre className="bg-muted p-4 rounded text-xs overflow-x-auto">
            {`const [count, setCount] = useLocalStorage('counter', 0)
const [theme, setTheme] = useLocalStorage('theme', 'light')

// Values automatically sync with localStorage`}
          </pre>
        </CardContent>
      </Card>

      {/* useFetch Example */}
      <Card>
        <CardHeader>
          <CardTitle>useFetch Hook</CardTitle>
          <CardDescription>
            Custom fetch with caching (30s cache duration)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          )}
          {error && <div className="text-red-500">Error: {error.message}</div>}
          {data && (
            <div className="space-y-2">
              <Badge>Cached Data</Badge>
              <p className="font-semibold">{data.title}</p>
              <p className="text-sm text-muted-foreground">{data.body}</p>
            </div>
          )}
          <Button onClick={refetch} disabled={loading}>
            {loading ? "Fetching..." : "Refetch Data"}
          </Button>
          <p className="text-xs text-muted-foreground">
            💡 Data is cached for 30 seconds. Click refetch multiple times to
            see instant response from cache.
          </p>
          <pre className="bg-muted p-4 rounded text-xs overflow-x-auto">
            {`const { data, loading, error, refetch } = useFetch(
  'https://api.example.com/data',
  { cache: true, cacheDuration: 30000 }
)`}
          </pre>
        </CardContent>
      </Card>

      {/* Navigation to other examples */}
      <Card>
        <CardHeader>
          <CardTitle>More Examples</CardTitle>
          <CardDescription>
            Explore other pages to see hooks in action
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Link href="/products">
            <Button className="w-full" variant="outline">
              Products Page - useDebounce + useLocalStorage + Mutations
            </Button>
          </Link>
          <Link href="/users">
            <Button className="w-full" variant="outline">
              Users Page - Server Components + Suspense + Caching
            </Button>
          </Link>
          <Link href="/posts">
            <Button className="w-full" variant="outline">
              Posts Page - TanStack Query + All Shadcn Components
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
