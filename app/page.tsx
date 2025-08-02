"use client"

import { useState, useEffect } from "react"
import { TimetableView } from "@/components/timetable-view"
import { LoginForm } from "@/components/login-form"
import { AdminPanel } from "@/components/admin-panel"
import { Button } from "@/components/ui/button"
import { LogOut, Settings } from "lucide-react"

export interface TimeSlot {
  id: string
  day: string
  time: string
  subject?: string
  fullName?: string
  color?: string
}

export interface User {
  id: string
  username: string
  role: "admin" | "user"
}

export default function Home() {
  const [user, setUser] = useState<User | null>(null)
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([])
  const [showAdminPanel, setShowAdminPanel] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    // Load timetable data
    loadTimetable()
  }, [])

  useEffect(() => {
    // Poll for updates every 30 seconds if user is not admin
    if (user && user.role !== "admin") {
      const interval = setInterval(loadTimetable, 30000)
      return () => clearInterval(interval)
    }
  }, [user])

  const loadTimetable = async () => {
    try {
      const response = await fetch("/api/timetable")
      if (response.ok) {
        const data = await response.json()
        setTimeSlots(data)
      }
    } catch (error) {
      console.error("Failed to load timetable:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (username: string, password: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })

      if (response.ok) {
        const userData = await response.json()
        setUser(userData)
        localStorage.setItem("user", JSON.stringify(userData))
        return { success: true }
      } else {
        const error = await response.json()
        return { success: false, error: error.message }
      }
    } catch (error) {
      return { success: false, error: "Login failed" }
    }
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("user")
    setShowAdminPanel(false)
  }

  const updateTimeSlot = async (slotData: Partial<TimeSlot>) => {
    try {
      const response = await fetch("/api/timetable", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(slotData),
      })

      if (response.ok) {
        await loadTimetable() // Refresh data
        return { success: true }
      } else {
        return { success: false, error: "Failed to update slot" }
      }
    } catch (error) {
      return { success: false, error: "Update failed" }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading timetable...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginForm onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 relative">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-800 mb-4">BCA V Semester</h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-4">Section EB Timetable</p>
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <span className="font-medium">Academic Year 2025-2026</span>
          </div>

          {/* User Info and Controls */}
          <div className="absolute top-0 right-0 flex items-center gap-2">
            <div className="text-sm text-gray-600 bg-white px-3 py-1 rounded border border-gray-200">
              {user.username} ({user.role})
            </div>
            {user.role === "admin" && (
              <Button
                onClick={() => setShowAdminPanel(!showAdminPanel)}
                variant="outline"
                size="sm"
                className="bg-white"
              >
                <Settings className="w-4 h-4" />
              </Button>
            )}
            <Button onClick={handleLogout} variant="outline" size="sm" className="bg-white">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Admin Panel */}
        {user.role === "admin" && showAdminPanel && (
          <AdminPanel timeSlots={timeSlots} onUpdateSlot={updateTimeSlot} onClose={() => setShowAdminPanel(false)} />
        )}

        {/* Timetable */}
        <TimetableView
          timeSlots={timeSlots}
          isAdmin={user.role === "admin"}
          onUpdateSlot={user.role === "admin" ? updateTimeSlot : undefined}
        />
      </div>
    </div>
  )
}
