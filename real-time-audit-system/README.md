# AuditFlow - Enterprise Transaction & Audit Management System

A comprehensive, production-ready transaction management system built with Next.js 16, Supabase, and real-time features. Designed for enterprises requiring robust transaction tracking, complete audit trails, and advanced analytics.

## Features

### Core Functionality
- **Real-time Transaction Management** - Create, read, update, and delete transactions with instant updates
- **Multi-currency Support** - Handle USD, EUR, GBP, JPY, INR and other currencies
- **Transaction Categories** - Organize transactions with customizable categories and tags
- **Unique Reference Numbers** - Automatic generation of unique transaction identifiers
- **Transfer System** - Send money between users with recipient notifications

### Security & Compliance
- **Row-Level Security (RLS)** - Enterprise-grade data isolation using Supabase RLS policies
- **Role-Based Access Control** - Four user roles: User, Manager, Auditor, Admin
- **Complete Audit Trail** - Every action logged with timestamp, user, IP address, and changes
- **Fraud Detection** - Automatic flagging of suspicious transactions
- **Email Verification** - Secure signup with email confirmation

### Real-time Features
- **Live Transaction Feed** - WebSocket-powered updates using Supabase Realtime
- **Instant Notifications** - Real-time alerts for transactions, approvals, and flags
- **Live Dashboard Updates** - Automatic refresh when data changes
- **Notification Panel** - Unread counts, mark as read, and notification history

### Analytics & Reporting
- **Advanced Dashboard** - Overview statistics, charts, and recent activity
- **Transaction Breakdown** - Pie charts showing distribution by type
- **Category Analysis** - Bar charts for spending patterns
- **Monthly Trends** - Line charts tracking income, expenses, and net over time
- **Export Functionality** - Download data in CSV or JSON formats

### Admin Panel
- **User Management** - View all users, change roles, activate/deactivate accounts
- **Flagged Transactions** - Review and approve/reject suspicious transactions
- **Audit Trail Viewer** - Complete system log with filtering and search
- **System Statistics** - Platform-wide metrics and performance indicators

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Date Utilities**: date-fns

## Database Schema

### Tables
- `profiles` - User profiles extending auth.users
- `transactions` - All transaction records
- `transaction_categories` - Transaction categorization
- `audit_logs` - Complete system audit trail
- `notifications` - User notifications
- `transaction_approvals` - Approval workflow
- `analytics_snapshots` - Performance metrics

### Key Features
- Automatic triggers for audit logging
- Reference number generation
- Timestamp management
- Real-time publication enabled

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase account and project
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd auditflow
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file with:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run database migrations:
The SQL scripts in the `scripts/` folder will be automatically executed in order:
- `001_create_schema.sql` - Creates all tables and indexes
- `002_enable_rls.sql` - Enables RLS and creates policies
- `003_create_triggers.sql` - Sets up automatic triggers
- `004_seed_data.sql` - Seeds initial categories
- `005_realtime_setup.sql` - Enables real-time features

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Usage

### User Roles

**User** (Default)
- Create and manage own transactions
- View own analytics
- Receive notifications

**Manager**
- All user permissions
- View all transactions
- Approve/reject flagged transactions
- Access admin panel

**Auditor**
- All user permissions
- View complete audit trail
- Read-only access to all transactions
- Access admin panel

**Admin**
- Full system access
- User management
- System configuration
- All manager and auditor permissions

### Creating Transactions

1. Navigate to Dashboard → New Transaction
2. Select transaction type (Credit, Debit, Transfer, Refund)
3. Choose amount and currency
4. Add description and category
5. For transfers, select recipient
6. Submit - transaction appears immediately in feed

### Reviewing Audit Logs

1. Sign in as Admin or Auditor
2. Navigate to Admin Panel → Audit Trail
3. View all system activities
4. Click any log entry to see full details
5. Filter by severity, status, or user

### Managing Users

1. Sign in as Admin
2. Navigate to Admin Panel → User Management
3. View all registered users
4. Change user roles via dropdown
5. Activate/deactivate accounts

## Security Features

### Row-Level Security Policies
- Users can only view/modify their own transactions
- Admins/Managers can view all transactions
- Auditors have read-only access to everything
- Categories are read-only for regular users

### Audit Trail
Every action is logged with:
- User who performed the action
- Timestamp
- IP address (if available)
- Before/after changes
- Action status and severity

### Authentication
- Email/password authentication
- Email verification required
- Session management via Supabase Auth
- Protected routes via middleware

## Real-time Architecture

### Supabase Realtime Subscriptions
- `transactions` table - Live transaction updates
- `notifications` table - Instant notification delivery
- `audit_logs` table - Real-time audit trail

### Implementation
```typescript
const channel = supabase
  .channel('transactions')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'transactions',
    filter: `user_id=eq.${userId}`
  }, (payload) => {
    // Handle real-time update
  })
  .subscribe()
```

## API Routes

All data access is done through Supabase client libraries. No custom API routes required.

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
The app is a standard Next.js application and can be deployed to any platform supporting Next.js 16+.

## Performance Optimizations

- Server Components by default
- Optimistic UI updates
- Database indexes on frequently queried columns
- Connection pooling via Supabase
- Client-side caching with SWR patterns

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This is a demonstration project built for hackathons and enterprise showcases. Feel free to fork and customize for your needs.

## License

MIT License - feel free to use this project as a foundation for your enterprise applications.

## Support

For issues or questions:
- Check the documentation above
- Review the code comments
- Examine the database schema in `scripts/`

## Hackathon Ready

This project is designed to win hackathons with:
- Complete feature set covering all common requirements
- Production-ready code quality
- Comprehensive security implementation
- Real-time capabilities
- Professional UI/UX
- Full documentation

## Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Recharts](https://recharts.org/)

---

**AuditFlow** - Enterprise Transaction Management System
