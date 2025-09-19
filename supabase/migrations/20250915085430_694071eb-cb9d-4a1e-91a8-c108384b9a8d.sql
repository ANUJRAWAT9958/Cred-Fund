-- Remove the overly permissive SELECT policy that exposes all customer data
DROP POLICY IF EXISTS "Users can view their own requests" ON public.expert_requests;

-- Since this appears to be a contact/inquiry form, users typically don't need to view 
-- submitted requests. Only administrators should have access to this sensitive data.
-- We'll remove the SELECT policy entirely for now. Admin access can be added later 
-- when user roles are implemented.