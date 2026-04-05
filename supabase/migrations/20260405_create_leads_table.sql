-- Create leads table
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('listing', 'service')),
  source_id UUID NOT NULL,
  source_name TEXT NOT NULL,
  wechat TEXT NOT NULL,
  name TEXT,
  phone TEXT,
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_leads_type ON public.leads(type);
CREATE INDEX IF NOT EXISTS idx_leads_source_id ON public.leads(source_id);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads(created_at DESC);

-- Enable RLS
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Policy: authenticated users can read all leads
CREATE POLICY "Authenticated users can read all leads"
  ON public.leads
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Policy: anyone can insert leads (for public form submissions)
CREATE POLICY "Anyone can create leads"
  ON public.leads
  FOR INSERT
  WITH CHECK (true);
