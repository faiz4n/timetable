"use client"

import type React from "react"

import { useState } from "react"
import type { TimeSlot } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { X, Download, Upload, RotateCcw } from "lucide-react"

interface AdminPanelProps {
  timeSlots: TimeSlot[]
  onUpdateSlot: (slotData: Partial<TimeSlot>) => Promise<{ success: boolean; error?: string }>
  onClose: () => void
}

export function AdminPanel({ timeSlots, onUpdateSlot, onClose }: AdminPanelProps) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleExportData = () => {
    const dataStr = JSON.stringify(timeSlots, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = "timetable-data.json"
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string)
        setLoading(true)

        // Clear existing data and import new data
        for (const slot of importedData) {
          await onUpdateSlot(slot)
        }

        setMessage("Data imported successfully!")
        setLoading(false)
      } catch (error) {
        setMessage("Failed to import data. Please check the file format.")
        setLoading(false)
      }
    }
    reader.readAsText(file)
  }

  const handleResetTimetable = async () => {
    if (!confirm("Are you sure you want to reset the entire timetable? This action cannot be undone.")) {
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/timetable/reset", {
        method: "POST",
      })

      if (response.ok) {
        setMessage("Timetable reset successfully!")
        window.location.reload()
      } else {
        setMessage("Failed to reset timetable")
      }
    } catch (error) {
      setMessage("Failed to reset timetable")
    }
    setLoading(false)
  }

  return (
    <Card className="mb-8 border-2 border-blue-200">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl text-blue-800">Admin Panel</CardTitle>
            <CardDescription>Manage timetable data and settings</CardDescription>
          </div>
          <Button onClick={onClose} variant="ghost" size="sm">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button onClick={handleExportData} variant="outline" className="flex items-center gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export Data
          </Button>

          <div>
            <input type="file" accept=".json" onChange={handleImportData} className="hidden" id="import-file" />
            <Button
              onClick={() => document.getElementById("import-file")?.click()}
              variant="outline"
              className="flex items-center gap-2 w-full"
              disabled={loading}
            >
              <Upload className="w-4 h-4" />
              Import Data
            </Button>
          </div>

          <Button
            onClick={handleResetTimetable}
            variant="destructive"
            className="flex items-center gap-2"
            disabled={loading}
          >
            <RotateCcw className="w-4 h-4" />
            Reset All
          </Button>
        </div>

        {message && (
          <Alert className="mt-4">
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-800 mb-2">Quick Stats</h4>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>Total Slots: {timeSlots.length}</div>
            <div>Filled Slots: {timeSlots.filter((slot) => slot.subject).length}</div>
            <div>Empty Slots: {timeSlots.filter((slot) => !slot.subject).length}</div>
            <div>
              Unique Subjects: {new Set(timeSlots.filter((slot) => slot.subject).map((slot) => slot.subject)).size}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
