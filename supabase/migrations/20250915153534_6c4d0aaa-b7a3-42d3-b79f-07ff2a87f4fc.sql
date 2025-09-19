-- Add SELECT policy to protect customer contact information in expert_requests table
-- This policy ensures that sensitive customer data cannot be accessed via the public API
-- Data can only be accessed through Supabase dashboard or backend systems with service role keys

CREATE POLICY "Restrict public access to expert requests" 
ON public.expert_requests 
FOR SELECT 
USING (false);

-- Add a comment explaining the security measure
COMMENT ON POLICY "Restrict public access to expert requests" ON public.expert_requests 
IS 'Prevents public API access to sensitive customer contact information. Data accessible only via Supabase dashboard or service role.';