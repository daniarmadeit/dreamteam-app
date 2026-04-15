-- Add slug column to services table
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_services_slug ON public.services(slug);

-- Insert initial services data
INSERT INTO public.services (title, slug, description, image, status) VALUES
(
  '货币兑换',
  'currency-exchange',
  E'在阿拉木图投资或生活，货币兑换是您经常面临的问题。银行排队时间长，汇率不透明，让每次兑换都成为烦恼。\n\n我们提供快速便捷的货币兑换服务，支持人民币、美元、坚戈等多种货币。优惠的汇率，无需排队，5分钟完成交易。\n\n专业团队随时为您服务，大额兑换享受VIP专属通道。立即咨询，让您的资金流转更加自由。',
  'https://images.unsplash.com/photo-1559526324-593bc073d938?w=800',
  'published'
),
(
  '企业注册',
  'business-registration',
  E'想在哈萨克斯坦开展业务，却被复杂的注册流程和语言障碍困扰？文件准备、法律条款、政府审批，每一步都充满不确定性。\n\n我们提供一站式企业注册服务，从公司类型选择到完成注册，全程中文指导。资深顾问熟悉当地法规，帮您规避风险，最快7天完成注册。\n\n超过500家中资企业选择我们的服务。专业、高效、透明，让您的事业在哈萨克斯坦顺利起步。',
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800',
  'published'
),
(
  '法律支持',
  'legal-support',
  E'房地产交易涉及大额资金，合同陷阱、产权纠纷、税务风险随时可能出现。语言不通，法律不熟，每一步都如履薄冰。\n\n我们的律师团队精通中哈两国法律，为您的每笔交易提供全程法律保障。合同审核、产权调查、纠纷解决，确保您的权益100%受保护。\n\n已成功处理超过1000起房产交易案件，零纠纷记录。专业护航，让您的投资安心无忧。',
  'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
  'published'
)
ON CONFLICT (slug) DO NOTHING;
