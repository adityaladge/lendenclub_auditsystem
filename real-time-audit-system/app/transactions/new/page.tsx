import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { NewTransactionForm } from "@/components/transactions/new-transaction-form"

export default async function NewTransactionPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch categories
  const { data: categories } = await supabase.from("transaction_categories").select("*").order("name")

  // Fetch users for transfer
  const { data: users } = await supabase.from("profiles").select("id, full_name, email").neq("id", user.id)

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 p-6 md:p-10">
        <div className="mx-auto max-w-2xl space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">New Transaction</h1>
            <p className="text-muted-foreground">Create a new transaction record</p>
          </div>

          <NewTransactionForm categories={categories || []} users={users || []} userId={user.id} />
        </div>
      </div>
    </div>
  )
}
