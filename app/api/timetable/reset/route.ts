import { NextResponse } from "next/server"

export async function POST() {
  try {
    // In a real application, you would clear the database here
    // For this demo, we'll just return success
    // The actual reset would happen in the main timetable route

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ message: "Failed to reset timetable" }, { status: 500 })
  }
}
