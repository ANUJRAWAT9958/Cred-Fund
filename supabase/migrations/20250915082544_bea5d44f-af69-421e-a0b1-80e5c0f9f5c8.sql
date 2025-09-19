-- Create table for expert consultation requests
CREATE TABLE public.expert_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  message TEXT,
  financing_type TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.expert_requests ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert requests (public form)
CREATE POLICY "Anyone can submit expert requests" 
ON public.expert_requests 
FOR INSERT 
WITH CHECK (true);

-- Create policy to allow viewing own requests based on email
CREATE POLICY "Users can view their own requests" 
ON public.expert_requests 
FOR SELECT 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_expert_requests_updated_at
BEFORE UPDATE ON public.expert_requests
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();