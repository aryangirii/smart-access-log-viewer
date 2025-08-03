"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, Filter } from "lucide-react"

interface LogEntry {
  id: number
  username: string
  status: "success" | "failed"
  timestamp: string
  ip?: string
  userAgent?: string
}

const mockLogs: LogEntry[] = [
  {
    id: 1,
    username: "admin",
    status: "success",
    timestamp: "3 Aug 2025, 10:30 AM",
    ip: "192.168.1.100",
    userAgent: "Chrome/91.0",
  },
  {
    id: 2,
    username: "john.doe",
    status: "failed",
    timestamp: "3 Aug 2025, 10:15 AM",
    ip: "192.168.1.101",
    userAgent: "Firefox/89.0",
  },
  {
    id: 3,
    username: "admin",
    status: "success",
    timestamp: "3 Aug 2025, 09:45 AM",
    ip: "192.168.1.100",
    userAgent: "Chrome/91.0",
  },
  {
    id: 4,
    username: "jane.smith",
    status: "success",
    timestamp: "3 Aug 2025, 09:30 AM",
    ip: "192.168.1.102",
    userAgent: "Safari/14.1",
  },
  {
    id: 5,
    username: "hacker123",
    status: "failed",
    timestamp: "3 Aug 2025, 09:15 AM",
    ip: "10.0.0.50",
    userAgent: "curl/7.68.0",
  },
  {
    id: 6,
    username: "admin",
    status: "failed",
    timestamp: "3 Aug 2025, 08:45 AM",
    ip: "192.168.1.100",
    userAgent: "Chrome/91.0",
  },
]

interface AccessLogsTableProps {
  expanded?: boolean
}

export function AccessLogsTable({ expanded = false }: AccessLogsTableProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const filteredAndSortedLogs = useMemo(() => {
    let filtered = mockLogs

    if (statusFilter !== "all") {
      filtered = filtered.filter((log) => log.status === statusFilter)
    }

    return filtered.sort((a, b) => {
      const dateA = new Date(a.timestamp).getTime()
      const dateB = new Date(b.timestamp).getTime()
      return sortOrder === "desc" ? dateB - dateA : dateA - dateB
    })
  }, [statusFilter, sortOrder])

  const displayLogs = expanded ? filteredAndSortedLogs : filteredAndSortedLogs.slice(0, 4)

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">Access Logs</CardTitle>
            <CardDescription>Recent login attempts and system access</CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={() => setSortOrder(sortOrder === "desc" ? "asc" : "desc")}>
              <ArrowUpDown className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-2 font-semibold text-gray-700 dark:text-gray-300">Username</th>
                <th className="text-left py-3 px-2 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                <th className="text-left py-3 px-2 font-semibold text-gray-700 dark:text-gray-300">Timestamp</th>
                {expanded && (
                  <>
                    <th className="text-left py-3 px-2 font-semibold text-gray-700 dark:text-gray-300">IP Address</th>
                    <th className="text-left py-3 px-2 font-semibold text-gray-700 dark:text-gray-300">User Agent</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {displayLogs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <td className="py-3 px-2">
                    <span className="font-medium text-gray-900 dark:text-white">{log.username}</span>
                  </td>
                  <td className="py-3 px-2">
                    <Badge
                      variant={log.status === "success" ? "default" : "destructive"}
                      className={
                        log.status === "success"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                      }
                    >
                      {log.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-2 text-gray-600 dark:text-gray-400">{log.timestamp}</td>
                  {expanded && (
                    <>
                      <td className="py-3 px-2 text-gray-600 dark:text-gray-400 font-mono text-sm">{log.ip}</td>
                      <td className="py-3 px-2 text-gray-600 dark:text-gray-400 text-sm">{log.userAgent}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!expanded && filteredAndSortedLogs.length > 4 && (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing 4 of {filteredAndSortedLogs.length} entries
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
