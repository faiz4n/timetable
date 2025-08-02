import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
// In a real application, you would use a database
const timetableData = [
  {
    id: "monday-9:30-10:30",
    day: "monday",
    time: "9:30-10:30",
    subject: "CG",
    fullName: "Computer Graphics",
    color: "purple",
  },
  {
    id: "monday-10:30-11:30",
    day: "monday",
    time: "10:30-11:30",
    subject: "OS",
    fullName: "Operating System",
    color: "teal",
  },
  { id: "monday-11:30-12:30", day: "monday", time: "11:30-12:30", subject: "EL", fullName: "Elective", color: "pink" },
  {
    id: "tuesday-9:30-10:30",
    day: "tuesday",
    time: "9:30-10:30",
    subject: "OS",
    fullName: "Operating System",
    color: "teal",
  },
  {
    id: "tuesday-10:30-11:30",
    day: "tuesday",
    time: "10:30-11:30",
    subject: "CG",
    fullName: "Computer Graphics",
    color: "purple",
  },
  {
    id: "tuesday-11:30-12:30",
    day: "tuesday",
    time: "11:30-12:30",
    subject: "EL",
    fullName: "Elective",
    color: "pink",
  },
  {
    id: "wednesday-10:30-11:30",
    day: "wednesday",
    time: "10:30-11:30",
    subject: "CG",
    fullName: "Computer Graphics",
    color: "purple",
  },
  {
    id: "wednesday-11:30-12:30",
    day: "wednesday",
    time: "11:30-12:30",
    subject: "EL",
    fullName: "Elective",
    color: "pink",
  },
  {
    id: "wednesday-1:00-2:00",
    day: "wednesday",
    time: "1:00-2:00",
    subject: "OS",
    fullName: "Operating System",
    color: "teal",
  },
  {
    id: "thursday-10:30-11:30",
    day: "thursday",
    time: "10:30-11:30",
    subject: "CG",
    fullName: "Computer Graphics",
    color: "purple",
  },
  {
    id: "thursday-11:30-12:30",
    day: "thursday",
    time: "11:30-12:30",
    subject: "OS",
    fullName: "Operating System",
    color: "teal",
  },
  {
    id: "thursday-3:00-4:00",
    day: "thursday",
    time: "3:00-4:00",
    subject: "CG LAB",
    fullName: "Computer Graphics Lab",
    color: "blue",
  },
  {
    id: "friday-full-day",
    day: "friday",
    time: "full-day",
    subject: "PROJECT",
    fullName: "Minor Project / Summer Training",
    color: "gray",
  },
]

export async function GET() {
  return NextResponse.json(timetableData)
}

export async function PUT(request: NextRequest) {
  try {
    const slotData = await request.json()
    const { id, day, time, subject, fullName, color } = slotData

    const slotId = id || `${day}-${time}`
    const existingSlotIndex = timetableData.findIndex((slot) => slot.id === slotId)

    if (subject && fullName) {
      // Update or create slot
      const newSlot = { id: slotId, day, time, subject, fullName, color }

      if (existingSlotIndex >= 0) {
        timetableData[existingSlotIndex] = newSlot
      } else {
        timetableData.push(newSlot)
      }
    } else {
      // Clear slot
      if (existingSlotIndex >= 0) {
        timetableData.splice(existingSlotIndex, 1)
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ message: "Failed to update timetable" }, { status: 500 })
  }
}
