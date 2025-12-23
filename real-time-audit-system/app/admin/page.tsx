import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminStats } from "@/components/admin/admin-stats"
import { FlaggedTransactions } from "@/components/admin/flagged-transactions"
import { UserManagement } from "@/components/admin/user-management"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AuditTrail } from "@/components/admin/audit-trail"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Check if user has admin/manager/auditor role
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!profile || !["admin", "manager", "auditor"].includes(profile.role)) {
    redirect("/dashboard")
  }

  // Fetch all transactions for admin view
  const { data: allTransactions } = await supabase
    .from("transactions")
    .select("*")
    .order("created_at", { ascending: false })

  // Fetch all users
  const { data: allUsers } = await supabase.from("profiles").select("*").order("created_at", { ascending: false })

  // Fetch audit logs
  const { data: auditLogs } = await supabase
    .from("audit_logs")
    .select(
      `
      *,
      user:profiles(full_name, email)
    `,
    )
    .order("created_at", { ascending: false })
    .limit(100)

  const flaggedTransactions = allTransactions?.filter((t) => t.is_flagged) || []

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 space-y-6 p-6 md:p-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-muted-foreground">Manage users, transactions, and view system audit logs</p>
        </div>

        <AdminStats transactions={allTransactions || []} users={allUsers || []} />

        <Tabs defaultValue="flagged" className="space-y-6">
          <TabsList>
            <TabsTrigger value="flagged">Flagged Transactions</TabsTrigger>
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
          </TabsList>

          <TabsContent value="flagged">
            <FlaggedTransactions transactions={flaggedTransactions} />
          </TabsContent>

          <TabsContent value="users">
            <UserManagement users={allUsers || []} />
          </TabsContent>

          <TabsContent value="audit">
            <AuditTrail logs={auditLogs || []} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
