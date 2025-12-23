"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

interface Transaction {
  id: string
  amount: string
  status: string
  category: {
    name: string
    color: string
  } | null
}

interface CategoryAnalysisProps {
  transactions: Transaction[]
  userId: string
}

export function CategoryAnalysis({ transactions }: CategoryAnalysisProps) {
  const completedTransactions = transactions.filter((t) => t.status === "completed" && t.category)

  const categoryBreakdown = completedTransactions.reduce(
    (acc, t) => {
      const categoryName = t.category?.name || "Uncategorized"
      if (!acc[categoryName]) {
        acc[categoryName] = { total: 0, count: 0 }
      }
      acc[categoryName].total += Number.parseFloat(t.amount)
      acc[categoryName].count += 1
      return acc
    },
    {} as Record<string, { total: number; count: number }>,
  )

  const data = Object.entries(categoryBreakdown)
    .map(([category, stats]) => ({
      category,
      amount: Number(stats.total.toFixed(2)),
      count: stats.count,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 10)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Categories by Spending</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="category" className="text-xs" angle={-45} textAnchor="end" height={80} />
              <YAxis className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="amount" fill="#3b82f6" name="Amount ($)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="count" fill="#10b981" name="Transactions" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
