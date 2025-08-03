import { NextResponse } from "next/server"

export async function GET() {
  const healthData = {
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: Math.floor(Math.random() * 86400), // Random uptime for demo
    version: "1.0.0",
    services: {
      database: "connected",
      authentication: "active",
      logging: "operational",
    },
  }

  return NextResponse.json(healthData, {
    status: 200,
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  })
}
