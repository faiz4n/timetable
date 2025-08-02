"use client"

import { useState } from "react"
import type { TimeSlot } from "@/app/page"
import { EditSlotModal } from "./edit-slot-modal"

interface TimetableViewProps {
  timeSlots: TimeSlot[]
  isAdmin: boolean
  onUpdateSlot?: (slotData: Partial<TimeSlot>) => Promise<{ success: boolean; error?: string }>
}

const timeSlotIds = [
  { day: "monday", time: "8:30-9:30" },
  { day: "monday", time: "9:30-10:30" },
  { day: "monday", time: "10:30-11:30" },
  { day: "monday", time: "11:30-12:30" },
  { day: "monday", time: "1:00-2:00" },
  { day: "monday", time: "2:00-3:00" },
  { day: "monday", time: "3:00-4:00" },
  { day: "monday", time: "4:00-5:00" },
  { day: "tuesday", time: "8:30-9:30" },
  { day: "tuesday", time: "9:30-10:30" },
  { day: "tuesday", time: "10:30-11:30" },
  { day: "tuesday", time: "11:30-12:30" },
  { day: "tuesday", time: "1:00-2:00" },
  { day: "tuesday", time: "2:00-3:00" },
  { day: "tuesday", time: "3:00-4:00" },
  { day: "tuesday", time: "4:00-5:00" },
  { day: "wednesday", time: "8:30-9:30" },
  { day: "wednesday", time: "9:30-10:30" },
  { day: "wednesday", time: "10:30-11:30" },
  { day: "wednesday", time: "11:30-12:30" },
  { day: "wednesday", time: "1:00-2:00" },
  { day: "wednesday", time: "2:00-3:00" },
  { day: "wednesday", time: "3:00-4:00" },
  { day: "wednesday", time: "4:00-5:00" },
  { day: "thursday", time: "8:30-9:30" },
  { day: "thursday", time: "9:30-10:30" },
  { day: "thursday", time: "10:30-11:30" },
  { day: "thursday", time: "11:30-12:30" },
  { day: "thursday", time: "1:00-2:00" },
  { day: "thursday", time: "2:00-3:00" },
  { day: "thursday", time: "3:00-4:00" },
  { day: "thursday", time: "4:00-5:00" },
  { day: "friday", time: "full-day" },
]

const colorClassMap = {
  purple: "bg-purple-100 text-purple-800 border-2 border-purple-200",
  teal: "bg-teal-100 text-teal-800 border-2 border-teal-200",
  pink: "bg-pink-100 text-pink-800 border-2 border-pink-200",
  blue: "bg-blue-100 text-blue-800 border-2 border-blue-200",
  green: "bg-green-100 text-green-800 border-2 border-green-200",
  yellow: "bg-yellow-100 text-yellow-800 border-2 border-yellow-200",
  red: "bg-red-100 text-red-800 border-2 border-red-200",
  indigo: "bg-indigo-100 text-indigo-800 border-2 border-indigo-200",
  orange: "bg-orange-100 text-orange-800 border-2 border-orange-200",
  gray: "bg-gray-100 text-gray-800 border-2 border-gray-200",
  cyan: "bg-cyan-100 text-cyan-800 border-2 border-cyan-200",
  emerald: "bg-emerald-100 text-emerald-800 border-2 border-emerald-200",
}

export function TimetableView({ timeSlots, isAdmin, onUpdateSlot }: TimetableViewProps) {
  const [editingSlot, setEditingSlot] = useState<{ day: string; time: string } | null>(null)

  const getSlotData = (day: string, time: string) => {
    return timeSlots.find((slot) => slot.day === day && slot.time === time)
  }

  const handleSlotClick = (day: string, time: string) => {
    if (isAdmin && onUpdateSlot) {
      setEditingSlot({ day, time })
    }
  }

  const handleUpdateSlot = async (slotData: Partial<TimeSlot>) => {
    if (onUpdateSlot && editingSlot) {
      const result = await onUpdateSlot({
        ...slotData,
        day: editingSlot.day,
        time: editingSlot.time,
        id: `${editingSlot.day}-${editingSlot.time}`,
      })

      if (result.success) {
        setEditingSlot(null)
      }

      return result
    }
    return { success: false, error: "No update function available" }
  }

  const renderSlot = (day: string, time: string, className = "") => {
    const slotData = getSlotData(day, time)
    const isClickable = isAdmin && onUpdateSlot

    if (slotData?.subject) {
      const colorClasses = colorClassMap[slotData.color as keyof typeof colorClassMap] || colorClassMap.gray
      return (
        <div
          className={`course-card ${colorClasses} rounded-lg font-bold transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-lg ${isClickable ? "cursor-pointer" : ""} ${className}`}
          onClick={() => handleSlotClick(day, time)}
        >
          <div className="flex items-center justify-center min-h-[60px] px-2">{slotData.subject}</div>
        </div>
      )
    }

    return (
      <div
        className={`empty-slot bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 rounded-lg min-h-[60px] transition-all duration-200 ${isClickable ? "cursor-pointer hover:border-blue-400 hover:bg-blue-50" : ""} ${className}`}
        onClick={() => handleSlotClick(day, time)}
      />
    )
  }

  const renderBreakSlot = () => (
    <div className="break-card bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-amber-300 text-amber-800 rounded-lg font-bold flex items-center justify-center gap-2 min-h-[50px]">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        ></path>
      </svg>
      <span>Break</span>
    </div>
  )

  const uniqueSubjects = new Map()
  timeSlots.forEach((slot) => {
    if (slot.subject && slot.fullName && !uniqueSubjects.has(slot.subject)) {
      uniqueSubjects.set(slot.subject, { fullName: slot.fullName, color: slot.color })
    }
  })

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden mb-8">
        {/* Table Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <div className="grid grid-cols-10 gap-4 items-center">
            <div className="font-bold text-lg">Day</div>
            <div className="font-semibold text-center text-sm">8:30-9:30</div>
            <div className="font-semibold text-center text-sm">9:30-10:30</div>
            <div className="font-semibold text-center text-sm">10:30-11:30</div>
            <div className="font-semibold text-center text-sm">11:30-12:30</div>
            <div className="font-semibold text-center text-sm bg-blue-700 rounded px-2 py-1">12:30-1:00</div>
            <div className="font-semibold text-center text-sm">1:00-2:00</div>
            <div className="font-semibold text-center text-sm">2:00-3:00</div>
            <div className="font-semibold text-center text-sm">3:00-4:00</div>
            <div className="font-semibold text-center text-sm">4:00-5:00</div>
          </div>
        </div>

        {/* Table Body */}
        <div className="p-6">
          {["monday", "tuesday", "wednesday", "thursday"].map((day, index) => (
            <div
              key={day}
              className={`grid grid-cols-10 gap-4 py-4 ${index < 3 ? "border-b border-gray-100" : ""} hover:bg-gray-50 transition-colors items-center`}
            >
              <div className="font-bold text-gray-800 text-lg capitalize">{day}</div>
              {renderSlot(day, "8:30-9:30")}
              {renderSlot(day, "9:30-10:30")}
              {renderSlot(day, "10:30-11:30")}
              {renderSlot(day, "11:30-12:30")}
              {renderBreakSlot()}
              {renderSlot(day, "1:00-2:00")}
              {renderSlot(day, "2:00-3:00")}
              {renderSlot(day, "3:00-4:00")}
              {renderSlot(day, "4:00-5:00")}
            </div>
          ))}

          {/* Friday */}
          <div className="grid grid-cols-10 gap-4 py-4 hover:bg-gray-50 transition-colors items-center">
            <div className="font-bold text-gray-800 text-lg">Friday</div>
            {renderSlot("friday", "full-day", "col-span-9")}
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden space-y-6">
        {["monday", "tuesday", "wednesday", "thursday", "friday"].map((day) => (
          <div key={day} className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
              <h3 className="text-xl font-bold text-center capitalize">{day}</h3>
            </div>
            <div className="p-4 space-y-3">
              {day === "friday" ? (
                <div className="flex items-center gap-3">
                  <div className="min-w-[90px] font-semibold text-gray-600 text-right">Full Day</div>
                  {renderSlot("friday", "full-day", "flex-1")}
                </div>
              ) : (
                <>
                  {["8:30-9:30", "9:30-10:30", "10:30-11:30", "11:30-12:30"].map((time) => (
                    <div key={time} className="flex items-center gap-3">
                      <div className="min-w-[90px] font-semibold text-gray-600 text-right">{time}</div>
                      {renderSlot(day, time, "flex-1")}
                    </div>
                  ))}
                  <div className="flex items-center gap-3">
                    <div className="min-w-[90px] font-semibold text-gray-600 text-right">12:30-1:00</div>
                    <div className="flex-1">{renderBreakSlot()}</div>
                  </div>
                  {["1:00-2:00", "2:00-3:00", "3:00-4:00", "4:00-5:00"].map((time) => (
                    <div key={time} className="flex items-center gap-3">
                      <div className="min-w-[90px] font-semibold text-gray-600 text-right">{time}</div>
                      {renderSlot(day, time, "flex-1")}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Course Legend</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          {Array.from(uniqueSubjects.entries()).map(([code, details]) => {
            const colorClasses = colorClassMap[details.color as keyof typeof colorClassMap] || colorClassMap.gray
            const bgColorClass = colorClasses.split(" ").find((cls) => cls.startsWith("bg-"))
            const borderColorClass = colorClasses.split(" ").find((cls) => cls.startsWith("border-"))

            return (
              <div key={code} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-4 h-4 ${bgColorClass} ${borderColorClass} rounded`}></div>
                <span>
                  <strong>{code}:</strong> {details.fullName}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Edit Modal */}
      {editingSlot && (
        <EditSlotModal
          day={editingSlot.day}
          time={editingSlot.time}
          currentSlot={getSlotData(editingSlot.day, editingSlot.time)}
          onSave={handleUpdateSlot}
          onClose={() => setEditingSlot(null)}
        />
      )}
    </>
  )
}
