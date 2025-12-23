import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AnalyticsOverview } from "@/components/analytics/analytics-overview"
import { TransactionBreakdown } from "@/components/analytics/transaction-breakdown"
import { CategoryAnalysis } from "@/components/analytics/category-analysis"
import { MonthlyTrends } from "@/components/analytics/monthly-trends"
import { ExportData } from "@/components/analytics/export-data"

export default async function AnalyticsPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Fetch all user transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select(
      `
      *,
      category:transaction_categories(name, color, icon)
    `,
    )
    .or(`user_id.eq.${user.id},recipient_id.eq.${user.id}`)
    .order("created_at", { ascending: false })

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 space-y-6 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytics & Insights</h1>
            <p className="text-muted-foreground">Comprehensive analysis of your transaction data</p>
          </div>
          <ExportData transactions={transactions || []} />
        </div>

        <AnalyticsOverview transactions={transactions || []} userId={user.id} />

        <div className="grid gap-6 md:grid-cols-2">
          <TransactionBreakdown transactions={transactions || []} userId={user.id} />
          <CategoryAnalysis transactions={transactions || []} userId={user.id} />
        </div>

        <MonthlyTrends transactions={transactions || []} userId={user.id} />
      </div>
    </div>
  )
}
