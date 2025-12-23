"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Download, FileText, FileSpreadsheet } from "lucide-react"
import { format } from "date-fns"

interface Transaction {
  id: string
  reference_number: string
  amount: string
  currency: string
  transaction_type: string
  status: string
  description: string
  created_at: string
  is_flagged: boolean
}

interface ExportDataProps {
  transactions: Transaction[]
}

export function ExportData({ transactions }: ExportDataProps) {
  const exportToCSV = () => {
    const headers = ["Reference", "Date", "Type", "Amount", "Currency", "Status", "Description", "Flagged"].join(",")

    const rows = transactions
      .map((t) =>
        [
          t.reference_number,
          format(new Date(t.created_at), "yyyy-MM-dd HH:mm:ss"),
          t.transaction_type,
          t.amount,
          t.currency,
          t.status,
          `"${t.description.replace(/"/g, '""')}"`,
          t.is_flagged,
        ].join(","),
      )
      .join("\n")

    const csv = `${headers}\n${rows}`
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `transactions-${format(new Date(), "yyyy-MM-dd")}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const exportToJSON = () => {
    const json = JSON.stringify(transactions, null, 2)
    const blob = new Blob([json], { type: "application/json" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `transactions-${format(new Date(), "yyyy-MM-dd")}.json`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Export Data
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={exportToCSV}>
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Export as CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportToJSON}>
          <FileText className="mr-2 h-4 w-4" />
          Export as JSON
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
