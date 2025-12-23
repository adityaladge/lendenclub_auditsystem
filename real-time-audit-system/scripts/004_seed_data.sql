-- Insert default transaction categories
INSERT INTO public.transaction_categories (name, description, icon, color) VALUES
  ('Salary', 'Monthly salary and wages', 'Wallet', '#10b981'),
  ('Shopping', 'Retail and online purchases', 'ShoppingCart', '#f59e0b'),
  ('Food & Dining', 'Restaurants and groceries', 'Utensils', '#ef4444'),
  ('Transportation', 'Travel and commute expenses', 'Car', '#3b82f6'),
  ('Utilities', 'Bills and utilities', 'Zap', '#8b5cf6'),
  ('Healthcare', 'Medical and health expenses', 'Heart', '#ec4899'),
  ('Entertainment', 'Movies, games, subscriptions', 'Film', '#06b6d4'),
  ('Investment', 'Stocks, bonds, savings', 'TrendingUp', '#14b8a6'),
  ('Transfer', 'Money transfers', 'ArrowRightLeft', '#6366f1'),
  ('Other', 'Miscellaneous transactions', 'MoreHorizontal', '#64748b')
ON CONFLICT (name) DO NOTHING;

-- Create a demo admin user (you'll need to sign up first, then update the role)
-- This is just a placeholder - users will need to sign up through the UI
