-- Создание тестового пользователя для риелтора
-- Email: chingiz@dreamteam.app
-- Password: China123

-- Используем встроенную функцию Supabase для создания пользователя
-- Пароль будет захеширован автоматически

INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token
)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'chingiz@dreamteam.app',
  crypt('China123', gen_salt('bf')),
  NOW(),
  NOW(),
  NOW(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  FALSE,
  '',
  '',
  '',
  ''
)
ON CONFLICT (email) DO NOTHING;
