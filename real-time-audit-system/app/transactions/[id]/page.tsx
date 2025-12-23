import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { format } from "date-fns"
import Link from "next/link"
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Tag,
  User,
  AlertTriangle,
  CheckCircle,
  Clock,
  Hash,
  FileText,
} from "lucide-react"

export default async function TransactionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  if (id === "new") {
    redirect("/transactions/new")
  }

  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (!uuidRegex.test(id)) {
    notFound()
  }

  const { data: transaction } = await supabase
    .from("transactions")
    .select(
      `
      *,
      category:transaction_categories(name, color, icon),
      creator:profiles!user_id(full_name, email),
      recipient:profiles!recipient_id(full_name, email)
    `,
    )
    .eq("id", id)
    .single()

  if (!transaction) {
    notFound()
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-500" />
      case "failed":
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      default:
        return <Clock className="h-5 w-5" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="default">Completed</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 p-6 md:p-10">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/transactions">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Transaction Details</h1>
              <p className="text-muted-foreground">Complete information about this transaction</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {getStatusIcon(transaction.status)}
                      {transaction.description}
                    </CardTitle>
                    <CardDescription className="mt-2 font-mono text-xs">{transaction.reference_number}</CardDescription>
                  </div>
                  {transaction.is_flagged && (
                    <Badge variant="destructive" className="gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      Flagged
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="mb-2 text-sm font-medium text-muted-foreground">Amount</div>
                  <div className="flex items-baseline gap-2">
                    <DollarSign className="h-6 w-6 text-muted-foreground" />
                    <span className="text-4xl font-bold">
                      {transaction.currency} {Number.parseFloat(transaction.amount).toFixed(2)}
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <User className="h-4 w-4" />
                      Created By
                    </div>
                    <div>
                      <p className="font-medium">{transaction.creator?.full_name}</p>
                      <p className="text-sm text-muted-foreground">{transaction.creator?.email}</p>
                    </div>
                  </div>

                  {transaction.recipient && (
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <User className="h-4 w-4" />
                        Recipient
                      </div>
                      <div>
                        <p className="font-medium">{transaction.recipient.full_name}</p>
                        <p className="text-sm text-muted-foreground">{transaction.recipient.email}</p>
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Created At
                    </div>
                    <p className="font-medium">{format(new Date(transaction.created_at), "PPpp")}</p>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <Hash className="h-4 w-4" />
                      Transaction Type
                    </div>
                    <p className="font-medium capitalize">{transaction.transaction_type}</p>
                  </div>
                </div>

                {transaction.merchant_name && (
                  <>
                    <Separator />
                    <div>
                      <div className="mb-2 text-sm font-medium text-muted-foreground">Merchant</div>
                      <p className="font-medium">{transaction.merchant_name}</p>
                    </div>
                  </>
                )}

                {transaction.tags && transaction.tags.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <Tag className="h-4 w-4" />
                        Tags
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {transaction.tags.map((tag: string) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {transaction.is_flagged && transaction.flag_reason && (
                  <>
                    <Separator />
                    <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-medium text-destructive">
                        <AlertTriangle className="h-4 w-4" />
                        Flag Reason
                      </div>
                      <p className="text-sm">{transaction.flag_reason}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Current Status</span>
                      {getStatusBadge(transaction.status)}
                    </div>
                    {transaction.category && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Category</span>
                        <Badge variant="outline" style={{ borderColor: transaction.category.color }}>
                          {transaction.category.name}
                        </Badge>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Currency</span>
                      <span className="font-medium">{transaction.currency}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <FileText className="h-4 w-4" />
                    Description
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">{transaction.description}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
