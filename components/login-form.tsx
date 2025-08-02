"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { User, Lock, BookOpen, Settings } from "lucide-react"

interface LoginFormProps {
  onLogin: (username: string, password: string) => Promise<{ success: boolean; error?: string }>
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [adminUsername, setAdminUsername] = useState("")
  const [adminPassword, setAdminPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showAdminLogin, setShowAdminLogin] = useState(false)

  const handleStudentAccess = async () => {
    setLoading(true)
    setError("")

    // Automatically log in as student without credentials
    const result = await onLogin("student", "auto-login")

    if (!result.success) {
      setError("Unable to access timetable. Please try again.")
    }

    setLoading(false)
  }

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await onLogin(adminUsername, adminPassword)

    if (!result.success) {
      setError(result.error || "Invalid admin credentials")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative">
      {/* Admin Button - Isolated in corner */}
      <button
        onClick={() => setShowAdminLogin(!showAdminLogin)}
        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        title="Admin Access"
      >
        <Settings className="w-4 h-4" />
      </button>

      <div className="w-full max-w-md">
        {/* Main Student Access Card */}
        <Card className="shadow-sm border border-gray-200 bg-white">
          <CardHeader className="text-center border-b border-gray-100 bg-gray-50">
            <CardTitle className="text-2xl font-semibold text-gray-800">BCA V Semester</CardTitle>
            <CardDescription className="text-gray-600">Section EB Timetable</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <BookOpen className="w-12 h-12 mx-auto text-gray-600 mb-4" />
              <h3 className="text-xl font-medium text-gray-800 mb-2">Class Timetable</h3>
              <p className="text-gray-600 text-sm">View your current class schedule</p>
            </div>

            {error && !showAdminLogin && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleStudentAccess}
              className="w-full h-11 bg-gray-800 hover:bg-gray-900 text-white"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Loading...
                </div>
              ) : (
                "View Timetable"
              )}
            </Button>

            <div className="mt-6 p-3 bg-gray-50 rounded border border-gray-200">
              <p className="text-xs text-gray-500 text-center">Academic Year 2025-2026 • Section EB</p>
            </div>
          </CardContent>
        </Card>

        {/* Admin Login Modal/Card */}
        {showAdminLogin && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-sm bg-white shadow-lg">
              <CardHeader className="border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-gray-700">Admin Access</CardTitle>
                  <button onClick={() => setShowAdminLogin(false)} className="text-gray-400 hover:text-gray-600">
                    ×
                  </button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Username"
                      value={adminUsername}
                      onChange={(e) => setAdminUsername(e.target.value)}
                      className="pl-10 border-gray-300 bg-white"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      type="password"
                      placeholder="Password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="pl-10 border-gray-300 bg-white"
                      required
                    />
                  </div>

                  {error && showAdminLogin && (
                    <Alert variant="destructive">
                      <AlertDescription className="text-sm">{error}</AlertDescription>
                    </Alert>
                  )}

                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowAdminLogin(false)}
                      className="flex-1"
                      disabled={loading}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1 bg-gray-800 hover:bg-gray-900" disabled={loading}>
                      {loading ? "..." : "Login"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
