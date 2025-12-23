"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, ArrowDownRight, Eye, AlertTriangle } from "lucide-react"
import { format } from "date-fns"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface Transaction {
  id: string
  reference_number: string
  amount: string
  currency: string
  transaction_type: string
  status: string
  description: string
  created_at: string
  user_id: string
  recipient_id: string | null
  is_flagged: boolean
  category: { name: string; color: string } | null
  creator: { full_name: string } | null
  recipient: { full_name: string } | null
}

interface TransactionsTableProps {
  transactions: Transaction[]
  userId: string
}

export function TransactionsTable({ transactions, userId }: TransactionsTableProps) {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredTransactions = transactions.filter(
    (t) =>
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.reference_number.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "pending":
        return "secondary"
      case "failed":
      case "flagged":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Reference</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                  No transactions found
                </TableCell>
              </TableRow>
            ) : (
              filteredTransactions.map((transaction) => {
                const isOwner = transaction.user_id === userId
                const amount = Number.parseFloat(transaction.amount)
                const isIncoming = !isOwner || transaction.transaction_type === "credit"

                return (
                  <TableRow key={transaction.id} className="cursor-pointer hover:bg-muted">
                    <TableCell className="font-mono text-xs">{transaction.reference_number}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {transaction.description}
                        {transaction.is_flagged && <AlertTriangle className="h-3 w-3 text-destructive" />}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {isIncoming ? (
                          <ArrowUpRight className="h-4 w-4 text-green-500" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-red-500" />
                        )}
                        <span className="capitalize">{transaction.transaction_type}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {transaction.category && (
                        <Badge variant="outline" style={{ borderColor: transaction.category.color }}>
                          {transaction.category.name}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className={`font-semibold ${isIncoming ? "text-green-500" : "text-red-500"}`}>
                      {isIncoming ? "+" : "-"}
                      {transaction.currency} {amount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(transaction.status)}>{transaction.status}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(new Date(transaction.created_at), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => router.push(`/transactions/${transaction.id}`)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
