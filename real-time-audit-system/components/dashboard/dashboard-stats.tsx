import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, CheckCircle, Clock, AlertTriangle, TrendingUp } from "lucide-react"

interface DashboardStatsProps {
  totalTransactions: number
  completedTransactions: number
  pendingTransactions: number
  flaggedTransactions: number
  totalVolume: number
}

export function DashboardStats({
  totalTransactions,
  completedTransactions,
  pendingTransactions,
  flaggedTransactions,
  totalVolume,
}: DashboardStatsProps) {
  const stats = [
    {
      title: "Total Transactions",
      value: totalTransactions,
      icon: Activity,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Completed",
      value: completedTransactions,
      icon: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Pending",
      value: pendingTransactions,
      icon: Clock,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      title: "Flagged",
      value: flaggedTransactions,
      icon: AlertTriangle,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      title: "Net Volume",
      value: `$${totalVolume.toFixed(2)}`,
      icon: TrendingUp,
      color: totalVolume >= 0 ? "text-green-500" : "text-red-500",
      bgColor: totalVolume >= 0 ? "bg-green-500/10" : "bg-red-500/10",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
