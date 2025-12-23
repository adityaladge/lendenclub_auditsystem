import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { TransactionChart } from "@/components/dashboard/transaction-chart"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { TransactionFeed } from "@/components/realtime/transaction-feed"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .or(`user_id.eq.${user.id},recipient_id.eq.${user.id}`)
    .order("created_at", { ascending: false })
    .limit(100)

  const recentTransactions = transactions?.slice(0, 10) || []

  const totalTransactions = transactions?.length || 0
  const completedTransactions = transactions?.filter((t) => t.status === "completed").length || 0
  const pendingTransactions = transactions?.filter((t) => t.status === "pending").length || 0
  const flaggedTransactions = transactions?.filter((t) => t.is_flagged).length || 0

  const totalVolume = transactions
    ?.filter((t) => t.status === "completed")
    .reduce((sum, t) => {
      if (t.user_id === user.id && t.transaction_type !== "credit") {
        return sum - Number.parseFloat(t.amount)
      } else if (t.recipient_id === user.id || t.transaction_type === "credit") {
        return sum + Number.parseFloat(t.amount)
      }
      return sum
    }, 0)

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 space-y-6 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, {profile?.full_name || "User"}</h1>
            <p className="text-muted-foreground">Here's what's happening with your transactions today</p>
          </div>
        </div>

        <DashboardStats
          totalTransactions={totalTransactions}
          completedTransactions={completedTransactions}
          pendingTransactions={pendingTransactions}
          flaggedTransactions={flaggedTransactions}
          totalVolume={totalVolume || 0}
        />

        <div className="grid gap-6 md:grid-cols-7">
          <div className="md:col-span-4">
            <TransactionChart transactions={transactions || []} />
          </div>
          <div className="md:col-span-3 space-y-6">
            <QuickActions />
            <TransactionFeed userId={user.id} initialTransactions={recentTransactions} />
          </div>
        </div>

        <RecentTransactions transactions={recentTransactions} userId={user.id} />
      </div>
    </div>
  )
}
