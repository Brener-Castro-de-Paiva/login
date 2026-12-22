// Detecta em qual página estamos pelo ID do formulário
const formLogin = document.getElementById('form-login');
const formCadastro = document.getElementById('form-cadastro');
const mensagem = document.getElementById('mensagem');

// ---------- LOGIN ----------
if (formLogin) {
  formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;
    const botao = document.getElementById('btn-login');

    botao.disabled = true;
    botao.textContent = 'Entrando...';
    mensagem.textContent = '';

    try {
      const { error } = await window.supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
      });

      if (error) throw error;

      // Login deu certo -> redireciona para o dashboard
      window.location.href = 'dashboard.html';
    } catch (erro) {
      console.error(erro);
      mensagem.textContent = 'E-mail ou senha inválidos.';
      mensagem.style.color = '#f87171';
    } finally {
      botao.disabled = false;
      botao.textContent = 'Entrar';
    }
  });
}

// ---------- CADASTRO ----------
if (formCadastro) {
  formCadastro.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;
    const botao = document.getElementById('btn-cadastro');

    botao.disabled = true;
    botao.textContent = 'Cadastrando...';
    mensagem.textContent = '';

    try {
      // 1. Cria usuário no Auth
      const { data, error } = await window.supabaseClient.auth.signUp({
        email: email,
        password: senha
      });

      if (error) throw error;

      // 2. Salva o nome na tabela perfis (se o usuário já tiver sessão ativa)
      if (data.user) {
        const { error: erroPerfil } = await window.supabaseClient
          .from('perfis')
          .insert({ id: data.user.id, nome_completo: nome });

        if (erroPerfil) throw erroPerfil;
      }

      mensagem.textContent = 'Conta criada! Faça login para continuar.';
      mensagem.style.color = '#4ade80';
      formCadastro.reset();
    } catch (erro) {
      console.error(erro);
      mensagem.textContent = 'Erro ao cadastrar. Verifique os dados.';
      mensagem.style.color = '#f87171';
    } finally {
      botao.disabled = false;
      botao.textContent = 'Cadastrar';
    }
  });
}