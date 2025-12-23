-- Script to update existing foreign keys if schema already exists
-- This script safely updates the foreign key constraints

-- Drop existing foreign key constraints if they exist
DO $$ 
BEGIN
  -- Drop old foreign keys from transactions table
  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'transactions_user_id_fkey' 
    AND table_name = 'transactions'
  ) THEN
    ALTER TABLE public.transactions DROP CONSTRAINT transactions_user_id_fkey;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'transactions_recipient_id_fkey' 
    AND table_name = 'transactions'
  ) THEN
    ALTER TABLE public.transactions DROP CONSTRAINT transactions_recipient_id_fkey;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'transactions_approved_by_fkey' 
    AND table_name = 'transactions'
  ) THEN
    ALTER TABLE public.transactions DROP CONSTRAINT transactions_approved_by_fkey;
  END IF;

  -- Drop old foreign keys from other tables
  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'audit_logs_user_id_fkey' 
    AND table_name = 'audit_logs'
  ) THEN
    ALTER TABLE public.audit_logs DROP CONSTRAINT audit_logs_user_id_fkey;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'notifications_user_id_fkey' 
    AND table_name = 'notifications'
  ) THEN
    ALTER TABLE public.notifications DROP CONSTRAINT notifications_user_id_fkey;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'transaction_approvals_approver_id_fkey' 
    AND table_name = 'transaction_approvals'
  ) THEN
    ALTER TABLE public.transaction_approvals DROP CONSTRAINT transaction_approvals_approver_id_fkey;
  END IF;
END $$;

-- Add new foreign keys pointing to profiles table
ALTER TABLE public.transactions 
  ADD CONSTRAINT transactions_user_id_fkey 
  FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

ALTER TABLE public.transactions 
  ADD CONSTRAINT transactions_recipient_id_fkey 
  FOREIGN KEY (recipient_id) REFERENCES public.profiles(id) ON DELETE SET NULL;

ALTER TABLE public.transactions 
  ADD CONSTRAINT transactions_approved_by_fkey 
  FOREIGN KEY (approved_by) REFERENCES public.profiles(id) ON DELETE SET NULL;

ALTER TABLE public.audit_logs 
  ADD CONSTRAINT audit_logs_user_id_fkey 
  FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE SET NULL;

ALTER TABLE public.notifications 
  ADD CONSTRAINT notifications_user_id_fkey 
  FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

ALTER TABLE public.transaction_approvals 
  ADD CONSTRAINT transaction_approvals_approver_id_fkey 
  FOREIGN KEY (approver_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

-- Add missing indexes
CREATE INDEX IF NOT EXISTS idx_transactions_recipient_id ON public.transactions(recipient_id);
CREATE INDEX IF NOT EXISTS idx_transactions_category_id ON public.transactions(category_id);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
