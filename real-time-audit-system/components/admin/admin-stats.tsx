"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Receipt, AlertTriangle, TrendingUp, DollarSign, Activity } from "lucide-react"

interface Transaction {
  id: string
  amount: string
  status: string
  is_flagged: boolean
  created_at: string
}

interface User {
  id: string
  is_active: boolean
  created_at: string
}

interface AdminStatsProps {
  transactions: Transaction[]
  users: User[]
}

export function AdminStats({ transactions, users }: AdminStatsProps) {
  const totalUsers = users.length
  const activeUsers = users.filter((u) => u.is_active).length
  const totalTransactions = transactions.length
  const flaggedTransactions = transactions.filter((t) => t.is_flagged).length
  const pendingTransactions = transactions.filter((t) => t.status === "pending").length

  const totalVolume = transactions
    .filter((t) => t.status === "completed")
    .reduce((sum, t) => sum + Number.parseFloat(t.amount), 0)

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      subtitle: `${activeUsers} active`,
    },
    {
      title: "Total Transactions",
      value: totalTransactions,
      icon: Receipt,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      subtitle: "All time",
    },
    {
      title: "Flagged Transactions",
      value: flaggedTransactions,
      icon: AlertTriangle,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
      subtitle: "Needs review",
    },
    {
      title: "Pending Review",
      value: pendingTransactions,
      icon: Activity,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
      subtitle: "Awaiting approval",
    },
    {
      title: "Total Volume",
      value: `$${totalVolume.toFixed(2)}`,
      icon: DollarSign,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      subtitle: "Platform-wide",
    },
    {
      title: "Success Rate",
      value: `${totalTransactions > 0 ? ((transactions.filter((t) => t.status === "completed").length / totalTransactions) * 100).toFixed(1) : 0}%`,
      icon: TrendingUp,
      color: "text-teal-500",
      bgColor: "bg-teal-500/10",
      subtitle: "Completion rate",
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
              <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
