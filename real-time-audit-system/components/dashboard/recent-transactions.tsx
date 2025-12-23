"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDownRight, ArrowUpRight, ArrowRightLeft, AlertTriangle } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import Link from "next/link"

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
  is_flagged: boolean
  reference_number: string
}

interface RecentTransactionsProps {
  transactions: Transaction[]
  userId: string
}

export function RecentTransactions({ transactions, userId }: RecentTransactionsProps) {
  const getTransactionIcon = (type: string, isOwner: boolean) => {
    if (type === "transfer") return <ArrowRightLeft className="h-4 w-4" />
    if (isOwner && type !== "credit") return <ArrowDownRight className="h-4 w-4 text-red-500" />
    return <ArrowUpRight className="h-4 w-4 text-green-500" />
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "pending":
        return "secondary"
      case "failed":
        return "destructive"
      case "flagged":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transactions.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-8">No transactions yet</p>
          ) : (
            transactions.map((transaction) => {
              const isOwner = transaction.user_id === userId
              const amount = Number.parseFloat(transaction.amount)
              const isIncoming = !isOwner || transaction.transaction_type === "credit"

              return (
                <Link key={transaction.id} href={`/transactions/${transaction.id}`}>
                  <div className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                        {getTransactionIcon(transaction.transaction_type, isOwner)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{transaction.description}</p>
                          {transaction.is_flagged && <AlertTriangle className="h-3 w-3 text-destructive" />}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(transaction.created_at), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className={`font-semibold ${isIncoming ? "text-green-500" : "text-red-500"}`}>
                          {isIncoming ? "+" : "-"}
                          {transaction.currency} {amount.toFixed(2)}
                        </p>
                        <Badge variant={getStatusColor(transaction.status)} className="text-xs">
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
