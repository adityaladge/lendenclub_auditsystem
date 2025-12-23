"use client"

import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { useEffect, useState } from "react"

interface Transaction {
  id: string
  amount: string
  currency: string
  transaction_type: string
  status: string
  description: string
  created_at: string
  user_id: string
  recipient_id: string | null
}

interface TransactionFeedProps {
  userId: string
  initialTransactions: Transaction[]
}

export function TransactionFeed({ userId, initialTransactions }: TransactionFeedProps) {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)
  const supabase = createClient()

  useEffect(() => {
    const channel = supabase
      .channel("transactions")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "transactions",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          console.log("[v0] Real-time transaction update:", payload)
          if (payload.eventType === "INSERT") {
            setTransactions((prev) => [payload.new as Transaction, ...prev.slice(0, 9)])
          } else if (payload.eventType === "UPDATE") {
            setTransactions((prev) =>
              prev.map((t) => (t.id === (payload.new as Transaction).id ? (payload.new as Transaction) : t)),
            )
          }
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId, supabase])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "pending":
        return "secondary"
      case "failed":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 animate-pulse text-primary" />
          <CardTitle>Live Transaction Feed</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transactions.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-4">No recent transactions</p>
          ) : (
            transactions.map((transaction) => {
              const amount = Number.parseFloat(transaction.amount)
              const isIncoming = transaction.transaction_type === "credit" || transaction.recipient_id === userId

              return (
                <div key={transaction.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${isIncoming ? "bg-green-500/10" : "bg-red-500/10"}`}
                    >
                      {isIncoming ? (
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{transaction.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(transaction.created_at), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-semibold ${isIncoming ? "text-green-500" : "text-red-500"}`}>
                      {isIncoming ? "+" : "-"}
                      {transaction.currency} {amount.toFixed(2)}
                    </p>
                    <Badge variant={getStatusColor(transaction.status)} className="text-xs">
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
