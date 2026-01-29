import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// GET /api/users - Fetch all users
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = searchParams.get("limit") || "10";

    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users?_limit=${limit}`,
      { next: { revalidate: 60 } }, // Cache for 60 seconds
    );

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await response.json();

    const withTimestamp = users.map((u: any) => ({
      ...u,
      fetchedAt: new Date().toISOString(),
    }));

    return NextResponse.json({
      success: true,
      data: withTimestamp,
      count: withTimestamp.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

// // POST /api/users - Create a new user (mock)
// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();

//     // Validation
//     if (!body.name || !body.email) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Name and email are required",
//         },
//         { status: 400 },
//       );
//     }

//     // Mock creation - in real app, save to database
//     const newUser = {
//       id: Date.now(),
//       name: body.name,
//       email: body.email,
//       username: body.username || body.email.split("@")[0],
//       phone: body.phone || "",
//       website: body.website || "",
//       createdAt: new Date().toISOString(),
//     };

//     return NextResponse.json(
//       {
//         success: true,
//         data: newUser,
//         message: "User created successfully",
//       },
//       { status: 201 },
//     );
//   } catch (error) {
//     return NextResponse.json(
//       {
//         success: false,
//         error: "Invalid request body",
//       },
//       { status: 400 },
//     );
//   }
// }
