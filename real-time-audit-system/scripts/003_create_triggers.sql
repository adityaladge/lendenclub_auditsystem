-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', 'New User'),
    new.email,
    COALESCE(new.raw_user_meta_data->>'role', 'user')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  new.updated_at = NOW();
  RETURN new;
END;
$$;

-- Apply updated_at trigger to relevant tables
DROP TRIGGER IF EXISTS set_updated_at_profiles ON public.profiles;
CREATE TRIGGER set_updated_at_profiles
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_updated_at_transactions ON public.transactions;
CREATE TRIGGER set_updated_at_transactions
  BEFORE UPDATE ON public.transactions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_updated_at_approvals ON public.transaction_approvals;
CREATE TRIGGER set_updated_at_approvals
  BEFORE UPDATE ON public.transaction_approvals
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Function to log all transaction changes to audit log
CREATE OR REPLACE FUNCTION public.log_transaction_changes()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  changes_json JSONB;
  action_text TEXT;
BEGIN
  IF TG_OP = 'INSERT' THEN
    action_text := 'TRANSACTION_CREATED';
    changes_json := to_jsonb(NEW);
  ELSIF TG_OP = 'UPDATE' THEN
    action_text := 'TRANSACTION_UPDATED';
    changes_json := jsonb_build_object(
      'old', to_jsonb(OLD),
      'new', to_jsonb(NEW)
    );
  ELSIF TG_OP = 'DELETE' THEN
    action_text := 'TRANSACTION_DELETED';
    changes_json := to_jsonb(OLD);
  END IF;

  INSERT INTO public.audit_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    changes,
    status,
    severity
  ) VALUES (
    auth.uid(),
    action_text,
    'transaction',
    COALESCE(NEW.id, OLD.id),
    changes_json,
    'success',
    CASE 
      WHEN TG_OP = 'DELETE' THEN 'warning'
      WHEN NEW.is_flagged = true THEN 'error'
      ELSE 'info'
    END
  );

  RETURN COALESCE(NEW, OLD);
END;
$$;

DROP TRIGGER IF EXISTS audit_transaction_changes ON public.transactions;
CREATE TRIGGER audit_transaction_changes
  AFTER INSERT OR UPDATE OR DELETE ON public.transactions
  FOR EACH ROW EXECUTE FUNCTION public.log_transaction_changes();

-- Function to generate unique reference numbers
CREATE OR REPLACE FUNCTION public.generate_reference_number()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
  ref_number TEXT;
  exists_check INTEGER;
BEGIN
  LOOP
    ref_number := 'TXN-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT || CLOCK_TIMESTAMP()::TEXT) FROM 1 FOR 12));
    
    SELECT COUNT(*) INTO exists_check
    FROM public.transactions
    WHERE reference_number = ref_number;
    
    EXIT WHEN exists_check = 0;
  END LOOP;
  
  RETURN ref_number;
END;
$$;

-- Trigger to auto-generate reference number if not provided
CREATE OR REPLACE FUNCTION public.set_transaction_reference()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.reference_number IS NULL THEN
    NEW.reference_number := public.generate_reference_number();
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_reference_before_insert ON public.transactions;
CREATE TRIGGER set_reference_before_insert
  BEFORE INSERT ON public.transactions
  FOR EACH ROW EXECUTE FUNCTION public.set_transaction_reference();
