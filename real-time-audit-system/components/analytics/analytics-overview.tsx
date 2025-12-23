"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Activity, Clock, AlertCircle } from "lucide-react"

interface Transaction {
  id: string
  amount: string
  transaction_type: string
  status: string
  user_id: string
  recipient_id: string | null
  created_at: string
  is_flagged: boolean
}

interface AnalyticsOverviewProps {
  transactions: Transaction[]
  userId: string
}

export function AnalyticsOverview({ transactions, userId }: AnalyticsOverviewProps) {
  const completedTransactions = transactions.filter((t) => t.status === "completed")

  const totalIncome = completedTransactions
    .filter((t) => t.recipient_id === userId || t.transaction_type === "credit")
    .reduce((sum, t) => sum + Number.parseFloat(t.amount), 0)

  const totalExpenses = completedTransactions
    .filter((t) => t.user_id === userId && t.transaction_type !== "credit" && t.recipient_id !== userId)
    .reduce((sum, t) => sum + Number.parseFloat(t.amount), 0)

  const netBalance = totalIncome - totalExpenses

  const avgTransactionValue =
    completedTransactions.length > 0
      ? completedTransactions.reduce((sum, t) => sum + Number.parseFloat(t.amount), 0) / completedTransactions.length
      : 0

  const pendingCount = transactions.filter((t) => t.status === "pending").length
  const flaggedCount = transactions.filter((t) => t.is_flagged).length

  const stats = [
    {
      title: "Total Income",
      value: `$${totalIncome.toFixed(2)}`,
      icon: TrendingUp,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      change: "+12.5%",
      changeColor: "text-green-500",
    },
    {
      title: "Total Expenses",
      value: `$${totalExpenses.toFixed(2)}`,
      icon: TrendingDown,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
      change: "-8.3%",
      changeColor: "text-red-500",
    },
    {
      title: "Net Balance",
      value: `$${netBalance.toFixed(2)}`,
      icon: DollarSign,
      color: netBalance >= 0 ? "text-green-500" : "text-red-500",
      bgColor: netBalance >= 0 ? "bg-green-500/10" : "bg-red-500/10",
      change: netBalance >= 0 ? "Positive" : "Negative",
      changeColor: netBalance >= 0 ? "text-green-500" : "text-red-500",
    },
    {
      title: "Avg Transaction",
      value: `$${avgTransactionValue.toFixed(2)}`,
      icon: Activity,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      change: `${completedTransactions.length} total`,
      changeColor: "text-muted-foreground",
    },
    {
      title: "Pending",
      value: pendingCount.toString(),
      icon: Clock,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
      change: "Awaiting",
      changeColor: "text-yellow-500",
    },
    {
      title: "Flagged",
      value: flaggedCount.toString(),
      icon: AlertCircle,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      change: "Review needed",
      changeColor: "text-orange-500",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`${stat.bgColor} rounded-full p-2`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${stat.changeColor} mt-1`}>{stat.change}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
