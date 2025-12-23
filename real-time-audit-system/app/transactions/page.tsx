import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { TransactionsTable } from "@/components/transactions/transactions-table"
import { TransactionFilters } from "@/components/transactions/transaction-filters"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"

export default async function TransactionsPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch all transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select(
      `
      *,
      category:transaction_categories(name, color),
      creator:profiles!user_id(full_name),
      recipient:profiles!recipient_id(full_name)
    `,
    )
    .or(`user_id.eq.${user.id},recipient_id.eq.${user.id}`)
    .order("created_at", { ascending: false })

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 space-y-6 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
            <p className="text-muted-foreground">View and manage all your transactions</p>
          </div>
          <Button asChild>
            <Link href="/transactions/new">
              <Plus className="mr-2 h-4 w-4" />
              New Transaction
            </Link>
          </Button>
        </div>

        <TransactionFilters />

        <TransactionsTable transactions={transactions || []} userId={user.id} />
      </div>
    </div>
  )
}
