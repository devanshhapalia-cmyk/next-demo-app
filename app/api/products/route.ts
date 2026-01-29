import { NextRequest, NextResponse } from 'next/server'

// export const dynamic = 'force-dynamic'

// In-memory storage for demo (resets on server restart)
let products = [
    { id: 1, name: 'Laptop', price: 999, category: 'Electronics', stock: 15 },
    { id: 2, name: 'Mouse', price: 29, category: 'Electronics', stock: 50 },
    { id: 3, name: 'Keyboard', price: 79, category: 'Electronics', stock: 30 },
    { id: 4, name: 'Monitor', price: 299, category: 'Electronics', stock: 20 },
    { id: 5, name: 'Headphones', price: 149, category: 'Electronics', stock: 25 },
]

// GET /api/products - Fetch all products
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams
        const category = searchParams.get('category')
        const search = searchParams.get('search')

        let filteredProducts = [...products]

        if (category) {
            filteredProducts = filteredProducts.filter(p =>
                p.category.toLowerCase() === category.toLowerCase()
            )
        }

        if (search) {
            filteredProducts = filteredProducts.filter(p =>
                p.name.toLowerCase().includes(search.toLowerCase())
            )
        }

        return NextResponse.json({
            success: true,
            data: filteredProducts,
            count: filteredProducts.length
        })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to fetch products' },
            { status: 500 }
        )
    }
}

// POST /api/products - Create new product
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()

        // Validation
        if (!body.name || !body.price || !body.category) {
            return NextResponse.json(
                { success: false, error: 'Name, price, and category are required' },
                { status: 400 }
            )
        }

        const newProduct = {
            id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
            name: body.name,
            price: parseFloat(body.price),
            category: body.category,
            stock: body.stock || 0
        }

        products.push(newProduct)

        return NextResponse.json({
            success: true,
            data: newProduct,
            message: 'Product created successfully'
        }, { status: 201 })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Invalid request body' },
            { status: 400 }
        )
    }
}

// PUT /api/products - Update product
export async function PUT(request: NextRequest) {
    try {
        const body = await request.json()

        if (!body.id) {
            return NextResponse.json(
                { success: false, error: 'Product ID is required' },
                { status: 400 }
            )
        }

        const index = products.findIndex(p => p.id === body.id)

        if (index === -1) {
            return NextResponse.json(
                { success: false, error: 'Product not found' },
                { status: 404 }
            )
        }

        products[index] = { ...products[index], ...body }

        return NextResponse.json({
            success: true,
            data: products[index],
            message: 'Product updated successfully'
        })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Invalid request body' },
            { status: 400 }
        )
    }
}

// DELETE /api/products - Delete product
export async function DELETE(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json(
                { success: false, error: 'Product ID is required' },
                { status: 400 }
            )
        }

        const index = products.findIndex(p => p.id === parseInt(id))

        if (index === -1) {
            return NextResponse.json(
                { success: false, error: 'Product not found' },
                { status: 404 }
            )
        }

        products.splice(index, 1)

        return NextResponse.json({
            success: true,
            message: 'Product deleted successfully'
        })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to delete product' },
            { status: 500 }
        )
    }
}
