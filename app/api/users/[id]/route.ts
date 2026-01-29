import { NextRequest, NextResponse } from 'next/server'

// GET /api/users/[id] - Fetch single user
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${params.id}`,
            { next: { revalidate: 60 } }
        )

        if (!response.ok) {
            return NextResponse.json(
                { success: false, error: 'User not found' },
                { status: 404 }
            )
        }

        const user = await response.json()

        return NextResponse.json({
            success: true,
            data: user
        })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to fetch user' },
            { status: 500 }
        )
    }
}

// PUT /api/users/[id] - Update user (mock)
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json()

        // Mock update - in real app, update in database
        const updatedUser = {
            id: parseInt(params.id),
            ...body,
            updatedAt: new Date().toISOString()
        }

        return NextResponse.json({
            success: true,
            data: updatedUser,
            message: 'User updated successfully'
        })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Invalid request body' },
            { status: 400 }
        )
    }
}

// DELETE /api/users/[id] - Delete user (mock)
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        // Mock deletion - in real app, delete from database
        return NextResponse.json({
            success: true,
            message: `User ${params.id} deleted successfully`
        })
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to delete user' },
            { status: 500 }
        )
    }
}
