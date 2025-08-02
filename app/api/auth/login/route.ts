import { type NextRequest, NextResponse } from "next/server"

// In a real application, you would validate against a database
const users = [
  { id: "1", username: "faizan", password: "Faizan@vips2025", role: "admin" },
  { id: "2", username: "student", password: "auto-login", role: "user" },
  { id: "3", username: "teacher", password: "teacher123", role: "user" },
]

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    const user = users.find((u) => u.username === username && u.password === password)

    if (!user) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
    }

    // In a real application, you would generate a JWT token here
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json(userWithoutPassword)
  } catch (error) {
    return NextResponse.json({ message: "Login failed" }, { status: 500 })
  }
}
