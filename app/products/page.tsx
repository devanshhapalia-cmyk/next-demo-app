"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useDebounce } from "@/hooks/use-debounce"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface Product {
    id: number
    name: string
    price: number
    category: string
    stock: number
}

export default function ProductsPage() {
    const { data: session } = useSession()
    const { toast } = useToast()
    const queryClient = useQueryClient()

    // Local state
    const [search, setSearch] = useState("")
    const [newProduct, setNewProduct] = useState({ name: "", price: "", category: "", stock: "" })

    // Custom hooks demonstration
    const debouncedSearch = useDebounce(search, 500)
    const [viewMode, setViewMode] = useLocalStorage<'grid' | 'list'>('products-view-mode', 'grid')

    // Fetch products with search
    const { data: productsData, isLoading } = useQuery({
        queryKey: ['products', debouncedSearch],
        queryFn: async () => {
            const url = debouncedSearch
                ? `/api/products?search=${debouncedSearch}`
                : '/api/products'
            const res = await fetch(url)
            if (!res.ok) throw new Error('Failed to fetch products')
            return res.json()
        },
    })

    // Create product mutation
    const createMutation = useMutation({
        mutationFn: async (product: Omit<Product, 'id'>) => {
            const res = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product),
            })
            if (!res.ok) throw new Error('Failed to create product')
            return res.json()
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
            setNewProduct({ name: "", price: "", category: "", stock: "" })
            toast({
                title: "Success!",
                description: "Product created successfully",
            })
        },
        onError: () => {
            toast({
                title: "Error",
                description: "Failed to create product",
                variant: "destructive",
            })
        },
    })

    // Delete product mutation
    const deleteMutation = useMutation({
        mutationFn: async (id: number) => {
            const res = await fetch(`/api/products?id=${id}`, {
                method: 'DELETE',
            })
            if (!res.ok) throw new Error('Failed to delete product')
            return res.json()
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
            toast({
                title: "Deleted",
                description: "Product deleted successfully",
            })
        },
    })

    const handleCreate = () => {
        if (!newProduct.name || !newProduct.price || !newProduct.category) {
            toast({
                title: "Validation Error",
                description: "Please fill in all required fields",
                variant: "destructive",
            })
            return
        }

        createMutation.mutate({
            name: newProduct.name,
            price: parseFloat(newProduct.price),
            category: newProduct.category,
            stock: parseInt(newProduct.stock) || 0,
        })
    }

    const products = productsData?.data || []

    return (
        <div className="container mx-auto py-10 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Products Management</h1>
                    <p className="text-muted-foreground">Demonstrates custom hooks & API routes</p>
                </div>
                <Link href="/dashboard">
                    <Button variant="outline">Back to Dashboard</Button>
                </Link>
            </div>

            {/* Custom Hooks Info */}
            <Card>
                <CardHeader>
                    <CardTitle>Custom Hooks in Use</CardTitle>
                    <CardDescription>This page demonstrates several custom hooks</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    <Badge>useDebounce (search)</Badge>
                    <Badge variant="secondary">useLocalStorage (view mode)</Badge>
                    <Badge variant="outline">useMutation (CRUD)</Badge>
                    <Badge>useQuery (caching)</Badge>
                </CardContent>
            </Card>

            {/* Search & View Mode */}
            <div className="flex gap-4">
                <Input
                    placeholder="Search products... (debounced 500ms)"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1"
                />
                <div className="flex gap-2">
                    <Button
                        variant={viewMode === 'grid' ? 'default' : 'outline'}
                        onClick={() => setViewMode('grid')}
                    >
                        Grid
                    </Button>
                    <Button
                        variant={viewMode === 'list' ? 'default' : 'outline'}
                        onClick={() => setViewMode('list')}
                    >
                        List
                    </Button>
                </div>
            </div>


            {/* Create Product Form - Only for authenticated users */}
            {session ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Create New Product</CardTitle>
                        <CardDescription>You are signed in as {session.user?.name}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                            <Input
                                placeholder="Product Name"
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                            />
                            <Input
                                type="number"
                                placeholder="Price"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                            />
                            <Input
                                placeholder="Category"
                                value={newProduct.category}
                                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                            />
                            <Input
                                type="number"
                                placeholder="Stock"
                                value={newProduct.stock}
                                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                            />
                            <Button onClick={handleCreate} disabled={createMutation.isPending}>
                                {createMutation.isPending ? 'Creating...' : 'Create'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>Create New Product</CardTitle>
                        <CardDescription>Sign in to create products</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link href="/api/auth/signin">
                            <Button className="w-full">Sign In to Create Products</Button>
                        </Link>
                    </CardContent>
                </Card>
            )}

            {/* Products List */}
            {isLoading ? (
                <p>Loading products...</p>
            ) : (
                <div className={viewMode === 'grid' ? 'grid gap-4 md:grid-cols-2 lg:grid-cols-3' : 'space-y-4'}>
                    {products.map((product: Product) => (
                        <Card key={product.id}>
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <CardTitle>{product.name}</CardTitle>
                                    <Badge>{product.category}</Badge>
                                </div>
                                <CardDescription>Stock: {product.stock}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between">
                                    <p className="text-2xl font-bold">${product.price}</p>
                                    <Button
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => deleteMutation.mutate(product.id)}
                                        disabled={deleteMutation.isPending}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
