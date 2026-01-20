// ================= LOGIN =================
const formLogin = document.getElementById('formLogin');

if (formLogin) {
  formLogin.addEventListener('submit', (e) => {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    if (usuario === 'admin' && senha === '1234') {
      window.location.href = 'cadastro.html';
    } else {
      alert('Usuário ou senha incorretos!');
    }
  });
}

// ================= CLIENTES =================
let clientes = JSON.parse(localStorage.getItem('clientes')) || [];

function salvarClientes() {
  localStorage.setItem('clientes', JSON.stringify(clientes));
}
// ================= CADASTRO =================
const formCadastro = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagem');

if (formCadastro) {
  formCadastro.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const modelo = document.getElementById('modelo').value;

    clientes.push({
      id: Date.now(),
      nome,
      telefone,
      modelo,
      atendido: false
    });
salvarClientes();
formCadastro.reset();

// MOSTRA A MENSAGEM
if (mensagem) {
  mensagem.style.display = 'block';
}

// redireciona depois de 1,2s
setTimeout(() => {
  window.location.href = 'lista.html';
}, 1200);

  });
}

// ================= LISTA =================
const listaClientes = document.getElementById('listaClientes');
const filtroModelo = document.getElementById('filtroModelo');

function mostrarClientes(filtro = '') {
  if (!listaClientes) return;

  listaClientes.innerHTML = '';

  const filtrados = clientes.filter(c =>
    c.modelo.toLowerCase().includes(filtro.toLowerCase())
  );

  if (filtrados.length === 0) {
    listaClientes.innerHTML = '<p>Nenhum cliente encontrado</p>';
    return;
  }

  filtrados.forEach(c => {
    const card = document.createElement('div');
    card.className = `cliente-card ${c.atendido ? 'atendido' : ''}`;

    card.innerHTML = `
      <p><strong>${c.nome}</strong></p>
      <p>${c.telefone}</p>
      <p>Modelo: ${c.modelo}</p>

      <div class="botoes-card">
        <button onclick="marcarAtendido(${c.id})">
          ${c.atendido ? 'Atendido ✔' : 'Marcar como atendido'}
        </button>
        <button class="editar" onclick="abrirModal(${c.id})">Editar</button>
        <button class="deletar" onclick="deletarCliente(${c.id})">Deletar</button>
      </div>
    `;

    listaClientes.appendChild(card);
  });
}

// ================= ATENDIDO =================
function marcarAtendido(id) {
  const cliente = clientes.find(c => c.id === id);
  if (!cliente) return;

  cliente.atendido = !cliente.atendido;
  salvarClientes();
  mostrarClientes(filtroModelo ? filtroModelo.value : '');
}

// ================= DELETAR =================
function deletarCliente(id) {
  if (!confirm('Deseja deletar este cliente?')) return;

  clientes = clientes.filter(c => c.id !== id);
  salvarClientes();
  mostrarClientes(filtroModelo ? filtroModelo.value : '');
}

// ================= MODAL EDITAR =================
let idEmEdicao = null;

const modal = document.getElementById('modalEditar');
const editNome = document.getElementById('editNome');
const editTelefone = document.getElementById('editTelefone');
const editModelo = document.getElementById('editModelo');
const salvarEdicao = document.getElementById('salvarEdicao');

function abrirModal(id) {
  const cliente = clientes.find(c => c.id === id);
  if (!cliente) return;

  idEmEdicao = id;
  editNome.value = cliente.nome;
  editTelefone.value = cliente.telefone;
  editModelo.value = cliente.modelo;

  modal.style.display = 'flex';
}

function fecharModal() {
  modal.style.display = 'none';
  idEmEdicao = null;
}

if (salvarEdicao) {
  salvarEdicao.addEventListener('click', () => {
    if (idEmEdicao === null) return;

    const cliente = clientes.find(c => c.id === idEmEdicao);
    if (!cliente) return;

    cliente.nome = editNome.value;
    cliente.telefone = editTelefone.value;
    cliente.modelo = editModelo.value;

    salvarClientes();
    fecharModal();
    mostrarClientes(filtroModelo ? filtroModelo.value : '');
  });
}

// ================= FILTRO + NOTIFICAÇÃO =================
const notificacao = document.getElementById('notificacao');

function mostrarNotificacao(texto) {
  if (!notificacao) return;

  notificacao.textContent = texto;
  notificacao.style.display = 'block';

  setTimeout(() => {
    notificacao.style.display = 'none';
  }, 3000);
}

if (filtroModelo) {
  filtroModelo.addEventListener('input', () => {
    const valor = filtroModelo.value;
    mostrarClientes(valor);

    const encontrados = clientes.filter(c =>
      c.modelo.toLowerCase().includes(valor.toLowerCase())
    );

    if (valor && encontrados.length > 0) {
      mostrarNotificacao(`🚗 ${encontrados.length} cliente(s) aguardando ${valor}`);
    }
  });
}

// ================= INIT =================
if (listaClientes) {
  mostrarClientes();
}


