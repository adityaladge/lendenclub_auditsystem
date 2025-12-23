"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Eye, CheckCircle, XCircle } from "lucide-react"
import { format } from "date-fns"
import { createClient } from "@/lib/supabase/client"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface Transaction {
  id: string
  reference_number: string
  amount: string
  currency: string
  description: string
  created_at: string
  is_flagged: boolean
  flag_reason: string | null
  status: string
}

interface FlaggedTransactionsProps {
  transactions: Transaction[]
}

export function FlaggedTransactions({ transactions }: FlaggedTransactionsProps) {
  const [localTransactions, setLocalTransactions] = useState(transactions)
  const [loading, setLoading] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleUnflag = async (transactionId: string) => {
    setLoading(transactionId)
    try {
      const { error } = await supabase
        .from("transactions")
        .update({ is_flagged: false, flag_reason: null })
        .eq("id", transactionId)

      if (error) throw error

      setLocalTransactions((prev) => prev.filter((t) => t.id !== transactionId))
    } catch (error) {
      console.error("Error unflagging transaction:", error)
    } finally {
      setLoading(null)
    }
  }

  const handleApprove = async (transactionId: string) => {
    setLoading(transactionId)
    try {
      const { error } = await supabase
        .from("transactions")
        .update({ status: "completed", is_flagged: false, flag_reason: null })
        .eq("id", transactionId)

      if (error) throw error

      setLocalTransactions((prev) => prev.filter((t) => t.id !== transactionId))
      router.refresh()
    } catch (error) {
      console.error("Error approving transaction:", error)
    } finally {
      setLoading(null)
    }
  }

  const handleReject = async (transactionId: string) => {
    setLoading(transactionId)
    try {
      const { error } = await supabase.from("transactions").update({ status: "failed" }).eq("id", transactionId)

      if (error) throw error

      setLocalTransactions((prev) => prev.filter((t) => t.id !== transactionId))
      router.refresh()
    } catch (error) {
      console.error("Error rejecting transaction:", error)
    } finally {
      setLoading(null)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Flagged Transactions
        </CardTitle>
        <CardDescription>Review and manage transactions that have been flagged for potential issues</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {localTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                    No flagged transactions
                  </TableCell>
                </TableRow>
              ) : (
                localTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-mono text-xs">{transaction.reference_number}</TableCell>
                    <TableCell className="font-semibold">
                      {transaction.currency} {Number.parseFloat(transaction.amount).toFixed(2)}
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>
                      <Badge variant="destructive">{transaction.flag_reason || "Unknown reason"}</Badge>
                    </TableCell>
                    <TableCell>{format(new Date(transaction.created_at), "MMM dd, yyyy")}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{transaction.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(`/transactions/${transaction.id}`)}
                          disabled={loading === transaction.id}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleApprove(transaction.id)}
                          disabled={loading === transaction.id}
                        >
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleReject(transaction.id)}
                          disabled={loading === transaction.id}
                        >
                          <XCircle className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
