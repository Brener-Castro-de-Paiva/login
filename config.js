// Configurações compartilhadas do Supabase
const SUPABASE_URL = 'https://jmxtodoxnwoebsjttuld.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_YDupmBrVEm6i00kIkodNqA_gfNxOKq_';

// Cria o cliente globalmente para todas as páginas
const { createClient } = supabase;
window.supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);