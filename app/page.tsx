"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/components/login-form"
import { AccessLogsTable } from "@/components/access-logs-table"
import { SystemStatus } from "@/components/system-status"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Dashboard() {
  const [loginError, setLoginError] = useState("")
  const router = useRouter()

  const handleLogin = (username: string, password: string) => {
    // Hardcoded credentials
    if (username === "admin" && password === "admin123") {
      setLoginError("")
      router.push("/logs")
    } else {
      setLoginError("Access Denied")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Login Panel - Left Side */}
          <div className="flex items-center justify-center">
            <LoginForm onLogin={handleLogin} error={loginError} />
          </div>

          {/* Access Logs Panel - Right Side */}
          <div className="space-y-6">
            <AccessLogsTable />
            <SystemStatus />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
