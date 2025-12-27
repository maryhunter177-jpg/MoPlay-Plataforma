import { createClient } from '@supabase/supabase-js'

// O ponto de exclamação ! no final avisa ao TypeScript que essas variáveis VÃO existir
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)