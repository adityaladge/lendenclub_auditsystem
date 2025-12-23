"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

interface Transaction {
  id: string
  amount: string
  transaction_type: string
  status: string
  user_id: string
  recipient_id: string | null
}

interface TransactionBreakdownProps {
  transactions: Transaction[]
  userId: string
}

export function TransactionBreakdown({ transactions, userId }: TransactionBreakdownProps) {
  const completedTransactions = transactions.filter((t) => t.status === "completed")

  const typeBreakdown = completedTransactions.reduce(
    (acc, t) => {
      const type = t.transaction_type
      if (!acc[type]) {
        acc[type] = 0
      }
      acc[type] += Number.parseFloat(t.amount)
      return acc
    },
    {} as Record<string, number>,
  )

  const data = Object.entries(typeBreakdown).map(([type, amount]) => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    value: Number(amount.toFixed(2)),
  }))

  const COLORS = ["#10b981", "#ef4444", "#3b82f6", "#f59e0b", "#8b5cf6"]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Type Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
