import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import {
  ArrowRight,
  Shield,
  Activity,
  BarChart3,
  Lock,
  Zap,
  Users,
  Database,
  Bell,
  Globe,
  CheckCircle,
  Receipt,
} from "lucide-react"

export default async function LandingPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Receipt className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">AuditFlow</span>
          </div>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/signup">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container py-24 md:py-32 lg:py-40">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border bg-muted px-4 py-2 text-sm">
              <Zap className="h-4 w-4 text-primary" />
              <span>Enterprise-Grade Transaction Management</span>
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Real-time Transaction Tracking with{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Complete Audit Trails
              </span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-balance text-lg text-muted-foreground md:text-xl">
              Built for enterprises that need comprehensive transaction management, real-time monitoring, advanced
              analytics, and complete audit compliance.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/auth/signup">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/auth/login">View Demo</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/50 py-20">
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                  Everything you need for financial operations
                </h2>
                <p className="text-balance text-lg text-muted-foreground">
                  A complete solution for transaction management, compliance, and analytics
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Activity className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Real-time Updates</h3>
                    <p className="text-sm text-muted-foreground">
                      Live transaction feeds with WebSocket support. Monitor all activities as they happen with instant
                      notifications.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10">
                      <Shield className="h-6 w-6 text-green-500" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Complete Audit Trail</h3>
                    <p className="text-sm text-muted-foreground">
                      Every action is logged with timestamps, user details, and IP addresses. Full compliance with
                      regulatory requirements.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
                      <BarChart3 className="h-6 w-6 text-blue-500" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Advanced Analytics</h3>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive dashboards with charts, trends, and insights. Export data in multiple formats for
                      reporting.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500/10">
                      <Lock className="h-6 w-6 text-orange-500" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Row-Level Security</h3>
                    <p className="text-sm text-muted-foreground">
                      Enterprise-grade security with RLS policies. Users only see their own data, admins have full
                      control.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10">
                      <Users className="h-6 w-6 text-purple-500" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Role-Based Access</h3>
                    <p className="text-sm text-muted-foreground">
                      Flexible role system with Admin, Manager, Auditor, and User roles. Granular permissions for every
                      operation.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-500/10">
                      <Database className="h-6 w-6 text-teal-500" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">Multi-Currency Support</h3>
                    <p className="text-sm text-muted-foreground">
                      Handle transactions in USD, EUR, GBP, JPY, INR and more. Automatic reference number generation and
                      tracking.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container">
            <div className="mx-auto max-w-5xl">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                  Built for compliance and scalability
                </h2>
                <p className="text-balance text-lg text-muted-foreground">
                  Meet the highest standards of security and auditability
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Automated Audit Logging</h3>
                      <p className="text-sm text-muted-foreground">
                        Every transaction, update, and deletion is automatically logged with complete context and
                        metadata.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Fraud Detection</h3>
                      <p className="text-sm text-muted-foreground">
                        Automatic flagging of suspicious transactions with customizable rules and thresholds.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Approval Workflows</h3>
                      <p className="text-sm text-muted-foreground">
                        Multi-level approval system for high-value transactions with notification system.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Bell className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Real-time Notifications</h3>
                      <p className="text-sm text-muted-foreground">
                        Instant alerts for new transactions, approvals, flags, and security events via in-app
                        notifications.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Globe className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Export & Reporting</h3>
                      <p className="text-sm text-muted-foreground">
                        Export transaction data in CSV or JSON formats for external analysis and compliance reporting.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Category Management</h3>
                      <p className="text-sm text-muted-foreground">
                        Organize transactions with customizable categories, tags, and metadata for better tracking.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/50 py-20">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                Ready to transform your transaction management?
              </h2>
              <p className="mb-8 text-balance text-lg text-muted-foreground">
                Join forward-thinking enterprises using AuditFlow for complete transaction visibility and control.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/auth/signup">
                    Create Free Account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/auth/login">Sign In</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-muted-foreground sm:flex-row">
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4" />
              <span>AuditFlow - Enterprise Transaction Management</span>
            </div>
            <p>Built with Next.js, Supabase, and Real-time WebSockets</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
