// Verifica se há usuário logado ao abrir a página
async function verificarSessao() {
  const { data: { user } } = await window.supabaseClient.auth.getUser();

  if (!user) {
    // Não logado -> volta para o login
    window.location.href = 'index.html';
    return;
  }

  // Busca o nome na tabela perfis
  const { data: perfil, error } = await window.supabaseClient
    .from('perfis')
    .select('nome_completo')
    .eq('id', user.id)
    .single();

  const boasVindas = document.getElementById('boas-vindas');

  if (error || !perfil) {
    boasVindas.textContent = 'Olá! Seu perfil ainda não foi preenchido.';
  } else {
    boasVindas.textContent = `Olá, ${perfil.nome_completo}! Você está autenticado.`;
  }
}

// Botão de logout
const btnLogout = document.getElementById('btn-logout');
btnLogout.addEventListener('click', async () => {
  await window.supabaseClient.auth.signOut();
  window.location.href = 'index.html';
});

// Executa ao carregar
verificarSessao();