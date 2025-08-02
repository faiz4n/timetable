"use client"

import { useState } from "react"
import type { TimeSlot } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface EditSlotModalProps {
  day: string
  time: string
  currentSlot?: TimeSlot
  onSave: (slotData: Partial<TimeSlot>) => Promise<{ success: boolean; error?: string }>
  onClose: () => void
}

const colors = [
  "purple",
  "teal",
  "pink",
  "blue",
  "green",
  "yellow",
  "red",
  "indigo",
  "orange",
  "gray",
  "cyan",
  "emerald",
]

const colorPreviewMap = {
  purple: "bg-purple-100 border-purple-200",
  teal: "bg-teal-100 border-teal-200",
  pink: "bg-pink-100 border-pink-200",
  blue: "bg-blue-100 border-blue-200",
  green: "bg-green-100 border-green-200",
  yellow: "bg-yellow-100 border-yellow-200",
  red: "bg-red-100 border-red-200",
  indigo: "bg-indigo-100 border-indigo-200",
  orange: "bg-orange-100 border-orange-200",
  gray: "bg-gray-100 border-gray-200",
  cyan: "bg-cyan-100 border-cyan-200",
  emerald: "bg-emerald-100 border-emerald-200",
}

export function EditSlotModal({ day, time, currentSlot, onSave, onClose }: EditSlotModalProps) {
  const [subject, setSubject] = useState(currentSlot?.subject || "")
  const [fullName, setFullName] = useState(currentSlot?.fullName || "")
  const [selectedColor, setSelectedColor] = useState(currentSlot?.color || "purple")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSave = async () => {
    if (!subject.trim() || !fullName.trim()) {
      setError("Both subject code and full name are required")
      return
    }

    setLoading(true)
    setError("")

    const result = await onSave({
      subject: subject.trim(),
      fullName: fullName.trim(),
      color: selectedColor,
    })

    if (result.success) {
      onClose()
    } else {
      setError(result.error || "Failed to save slot")
    }

    setLoading(false)
  }

  const handleClear = async () => {
    setLoading(true)
    setError("")

    const result = await onSave({
      subject: undefined,
      fullName: undefined,
      color: undefined,
    })

    if (result.success) {
      onClose()
    } else {
      setError(result.error || "Failed to clear slot")
    }

    setLoading(false)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Edit Time Slot</h3>

        <div className="mb-4 text-center text-sm text-gray-600 bg-gray-50 rounded-lg p-2">
          {day.charAt(0).toUpperCase() + day.slice(1)} • {time}
        </div>

        <div className="space-y-6">
          <div>
            <Label htmlFor="subject" className="text-sm font-medium text-gray-700">
              Subject Code
            </Label>
            <Input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., CG, OS, EL"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
              Full Subject Name
            </Label>
            <Input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Computer Graphics"
              className="mt-1"
            />
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700 mb-3 block">Choose Color</Label>
            <div className="grid grid-cols-6 gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`w-10 h-10 rounded-lg border-3 transition-all ${
                    colorPreviewMap[color as keyof typeof colorPreviewMap]
                  } ${selectedColor === color ? "border-gray-800 scale-110" : "border-transparent hover:scale-105"}`}
                  onClick={() => setSelectedColor(color)}
                />
              ))}
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>

        <div className="flex gap-3 mt-8">
          <Button onClick={handleClear} variant="destructive" className="flex-1" disabled={loading}>
            Clear Slot
          </Button>
          <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent" disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>
    </div>
  )
}
