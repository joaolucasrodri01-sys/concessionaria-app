const API = {
  async login(usuario, senha) {
    // FUTURO:
    // return fetch('/api/login')

    return usuario === 'admin' && senha === '1234';
  },

  getClientes() {
    return JSON.parse(localStorage.getItem('clientes')) || [];
  },

  addCliente(cliente) {
    const clientes = this.getClientes();
    clientes.push(cliente);
    localStorage.setItem('clientes', JSON.stringify(clientes));
  },

  updateCliente(clienteAtualizado) {
    let clientes = this.getClientes();
    clientes = clientes.map(c =>
      c.id === clienteAtualizado.id ? clienteAtualizado : c
    );
    localStorage.setItem('clientes', JSON.stringify(clientes));
  },

  deleteCliente(id) {
    let clientes = this.getClientes();
    clientes = clientes.filter(c => c.id !== id);
    localStorage.setItem('clientes', JSON.stringify(clientes));
  }
};
