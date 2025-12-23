"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { format, startOfMonth, subMonths } from "date-fns"

interface Transaction {
  id: string
  amount: string
  transaction_type: string
  status: string
  created_at: string
  user_id: string
  recipient_id: string | null
}

interface MonthlyTrendsProps {
  transactions: Transaction[]
  userId: string
}

export function MonthlyTrends({ transactions, userId }: MonthlyTrendsProps) {
  // Get last 6 months
  const monthsData = Array.from({ length: 6 }, (_, i) => {
    const monthDate = startOfMonth(subMonths(new Date(), 5 - i))
    return {
      month: format(monthDate, "MMM yyyy"),
      fullDate: monthDate,
      income: 0,
      expenses: 0,
      net: 0,
    }
  })

  transactions
    .filter((t) => t.status === "completed")
    .forEach((transaction) => {
      const transactionMonth = startOfMonth(new Date(transaction.created_at))
      const monthData = monthsData.find((m) => m.fullDate.getTime() === transactionMonth.getTime())

      if (monthData) {
        const amount = Number.parseFloat(transaction.amount)
        const isIncome = transaction.recipient_id === userId || transaction.transaction_type === "credit"

        if (isIncome) {
          monthData.income += amount
        } else if (transaction.user_id === userId) {
          monthData.expenses += amount
        }
        monthData.net = monthData.income - monthData.expenses
      }
    })

  const data = monthsData.map((m) => ({
    month: m.month,
    income: Number(m.income.toFixed(2)),
    expenses: Number(m.expenses.toFixed(2)),
    net: Number(m.net.toFixed(2)),
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Income" />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ r: 4 }}
                name="Expenses"
              />
              <Line type="monotone" dataKey="net" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Net" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
