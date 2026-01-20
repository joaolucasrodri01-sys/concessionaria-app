// ===== LOGIN =====
const formLogin = document.getElementById('formLogin');
if (formLogin) {
    
}

// ===== CADASTRO =====
const formCadastro = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagem');

if (formCadastro) {
  formCadastro.addEventListener('submit', (e) => {
    e.preventDefault();

    const cliente = {
      id: Date.now(),
      nome: nome.value,
      telefone: telefone.value,
      modelo: modelo.value,
      atendido: false
    };

    API.addCliente(cliente);

    mensagem.style.display = 'block';

    setTimeout(() => {
      window.location.href = 'lista.html';
    }, 1200);
  });
}

