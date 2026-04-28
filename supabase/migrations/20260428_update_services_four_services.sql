-- Add slug column if it doesn't exist
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_services_slug ON public.services(slug);

-- Clear existing services to start fresh
TRUNCATE TABLE public.services;

-- Insert 4 services with Chinese descriptions
INSERT INTO public.services (title, slug, description, image, status) VALUES
(
  '货币兑换',
  'currency-exchange',
  E'在阿拉木图投资或生活，货币兑换是您经常面临的问题。\n\n我们提供快速便捷的货币兑换服务，支持人民币、美元、坚戈等多种货币。优惠的汇率，无需排队，专业团队随时为您服务。\n\n立即咨询，让您的资金流转更加自由。',
  'https://images.unsplash.com/photo-1559526324-593bc073d938?w=800',
  'published'
),
(
  '企业注册',
  'business-registration',
  E'想在哈萨克斯坦开展业务？我们提供一站式企业注册服务。\n\n从公司类型选择到完成注册，全程中文指导。资深顾问熟悉当地法规，帮您规避风险，最快7天完成注册。\n\n专业、高效、透明，让您的事业在哈萨克斯坦顺利起步。',
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800',
  'published'
),
(
  '法律支持',
  'legal-support',
  E'房地产交易涉及大额资金，需要专业法律保障。\n\n我们的律师团队精通中哈两国法律，为您的每笔交易提供全程法律保障。合同审核、产权调查、纠纷解决，确保您的权益受保护。\n\n专业护航，让您的投资安心无忧。',
  'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
  'published'
),
(
  '产品营销',
  'product-marketing',
  E'想让您的产品在市场中脱颖而出？我们提供专业的产品营销服务。\n\n专业拍摄团队为您的产品打造高质量视觉内容，从拍摄到后期制作，全流程服务。精美的照片和视频，让您的产品更具吸引力。\n\n提升品牌形象，增加销售转化，让您的产品营销更成功。',
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800',
  'published'
);
