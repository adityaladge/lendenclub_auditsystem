"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, ArrowRightLeft, Download } from "lucide-react"
import { useRouter } from "next/navigation"

export function QuickActions() {
  const router = useRouter()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button className="w-full justify-start" onClick={() => router.push("/transactions/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Transaction
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start bg-transparent"
          onClick={() => router.push("/transactions")}
        >
          <ArrowRightLeft className="mr-2 h-4 w-4" />
          View All
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start bg-transparent"
          onClick={() => router.push("/analytics")}
        >
          <Download className="mr-2 h-4 w-4" />
          Export Data
        </Button>
      </CardContent>
    </Card>
  )
}
