"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FileText, AlertCircle, Info, AlertTriangle } from "lucide-react"
import { format } from "date-fns"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface AuditLog {
  id: string
  action: string
  entity_type: string
  entity_id: string | null
  status: string
  severity: string
  created_at: string
  user: {
    full_name: string
    email: string
  } | null
  changes: unknown
  ip_address: string | null
}

interface AuditTrailProps {
  logs: AuditLog[]
}

export function AuditTrail({ logs }: AuditTrailProps) {
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null)

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
      default:
        return <Info className="h-4 w-4 text-blue-500" />
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      case "error":
        return <Badge className="bg-orange-500">Error</Badge>
      case "warning":
        return <Badge className="bg-yellow-500">Warning</Badge>
      case "info":
      default:
        return <Badge variant="secondary">Info</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return <Badge variant="default">Success</Badge>
      case "failure":
        return <Badge variant="destructive">Failure</Badge>
      case "warning":
        return <Badge className="bg-yellow-500">Warning</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Audit Trail
          </CardTitle>
          <CardDescription>Complete log of all system activities and changes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <ScrollArea className="h-[600px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Severity</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Entity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.map((log) => (
                    <TableRow key={log.id} className="cursor-pointer hover:bg-muted">
                      <TableCell>{getSeverityIcon(log.severity)}</TableCell>
                      <TableCell className="font-medium">{log.action.replace(/_/g, " ")}</TableCell>
                      <TableCell>{log.user?.full_name || "System"}</TableCell>
                      <TableCell>
                        <span className="capitalize">{log.entity_type}</span>
                      </TableCell>
                      <TableCell>{getStatusBadge(log.status)}</TableCell>
                      <TableCell className="text-xs">{format(new Date(log.created_at), "MMM dd, HH:mm:ss")}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedLog(log)}>
                          <Info className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Log Details</CardTitle>
          <CardDescription>Detailed information about the selected audit log</CardDescription>
        </CardHeader>
        <CardContent>
          {selectedLog ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Action</p>
                <p className="text-sm">{selectedLog.action.replace(/_/g, " ")}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground">User</p>
                <p className="text-sm">{selectedLog.user?.full_name || "System"}</p>
                <p className="text-xs text-muted-foreground">{selectedLog.user?.email || "N/A"}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground">Severity</p>
                {getSeverityBadge(selectedLog.severity)}
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                {getStatusBadge(selectedLog.status)}
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground">IP Address</p>
                <p className="font-mono text-sm">{selectedLog.ip_address || "N/A"}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground">Timestamp</p>
                <p className="text-sm">{format(new Date(selectedLog.created_at), "PPpp")}</p>
              </div>

              {selectedLog.changes && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Changes</p>
                  <ScrollArea className="h-[200px] rounded-lg border bg-muted p-3">
                    <pre className="text-xs">{JSON.stringify(selectedLog.changes, null, 2)}</pre>
                  </ScrollArea>
                </div>
              )}
            </div>
          ) : (
            <div className="flex h-[400px] items-center justify-center text-center text-sm text-muted-foreground">
              Select a log entry to view details
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
