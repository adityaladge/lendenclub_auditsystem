-- Enable realtime for specific tables
-- Note: This requires Supabase Realtime to be enabled in your project

-- Enable realtime for transactions (for live updates)
ALTER PUBLICATION supabase_realtime ADD TABLE public.transactions;

-- Enable realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- Enable realtime for audit logs (for live audit trail)
ALTER PUBLICATION supabase_realtime ADD TABLE public.audit_logs;

-- Create a function to notify on new transactions
CREATE OR REPLACE FUNCTION public.notify_transaction_created()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Create notification for the transaction creator
  INSERT INTO public.notifications (user_id, title, message, type, link)
  VALUES (
    NEW.user_id,
    'Transaction Created',
    'Your ' || NEW.transaction_type || ' transaction of ' || NEW.currency || ' ' || NEW.amount || ' has been created.',
    'transaction',
    '/transactions/' || NEW.id
  );

  -- If it's a transfer, notify the recipient
  IF NEW.recipient_id IS NOT NULL THEN
    INSERT INTO public.notifications (user_id, title, message, type, link)
    VALUES (
      NEW.recipient_id,
      'Money Received',
      'You received ' || NEW.currency || ' ' || NEW.amount || ' from ' || 
      (SELECT full_name FROM public.profiles WHERE id = NEW.user_id),
      'transaction',
      '/transactions/' || NEW.id
    );
  END IF;

  -- If flagged, notify admins
  IF NEW.is_flagged = true THEN
    INSERT INTO public.notifications (user_id, title, message, type, link)
    SELECT 
      profiles.id,
      'Flagged Transaction Alert',
      'Transaction ' || NEW.reference_number || ' has been flagged for review.',
      'security',
      '/admin/transactions/' || NEW.id
    FROM public.profiles
    WHERE profiles.role IN ('admin', 'manager');
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS notify_on_transaction_created ON public.transactions;
CREATE TRIGGER notify_on_transaction_created
  AFTER INSERT ON public.transactions
  FOR EACH ROW EXECUTE FUNCTION public.notify_transaction_created();
