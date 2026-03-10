/**
 * CRUD Fazenda Virtual - API com verbos HTTP
 * GET → Listar | POST → Criar | PUT → Atualizar | DELETE → Remover
 * Tudo automático: 30 nomes de árvores
 */

const STORAGE_KEY = 'crud_fazenda_arvores';

const NOMES_ARVORES = [
  'Macieira', 'Laranjeira', 'Pinheiro', 'Palmeira', 'Pessegueiro', 'Eucalipto', 'Mangueira',
  'Goiabeira', 'Ameixeira', 'Cerejeira', 'Nogueira', 'Castanheira', 'Oliveira', 'Cajueiro',
  'Cocozeiro', 'Bananeira', 'Abacateiro', 'Limoeiro', 'Tangerineira', 'Romãzeira',
  'Figueira', 'Amendoeira', 'Nespereira', 'Caquizeiro', 'Acerola', 'Jabuticabeira',
  'Caramboleira', 'Gravioleira', 'Maracujazeiro', 'Pitangueira'
];

const tipos = ['pinheiro', 'frutifera', 'palmeira'];
const cores = ['#2E7D32', '#1B5E20', '#388E3C', '#43A047', '#66BB6A', '#81C784', '#4CAF50'];

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function getRandomName() {
  return NOMES_ARVORES[Math.floor(Math.random() * NOMES_ARVORES.length)];
}

function getRandomDifferentName(currentName) {
  const outras = NOMES_ARVORES.filter(n => n !== currentName);
  return outras.length > 0 ? outras[Math.floor(Math.random() * outras.length)] : getRandomName();
}

function gerarMock() {
  return {
    id: gerarId(),
    nome: getRandomName(),
    descricao: '',
    tipo: tipos[Math.floor(Math.random() * tipos.length)],
    cor: cores[Math.floor(Math.random() * cores.length)]
  };
}

function getStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function setStorage(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

function getAll() {
  let items = getStorage();
  if (items.length === 0) {
    items = [gerarMock(), gerarMock(), gerarMock()];
    setStorage(items);
  }
  return items;
}

function create(payload) {
  const items = getStorage();
  const novo = {
    id: gerarId(),
    nome: (payload && payload.nome) || getRandomName(),
    descricao: (payload && payload.descricao) || '',
    tipo: (payload && payload.tipo) || tipos[Math.floor(Math.random() * tipos.length)],
    cor: (payload && payload.cor) || cores[Math.floor(Math.random() * cores.length)]
  };
  items.push(novo);
  setStorage(items);
  return novo;
}

function getById(id) {
  return getStorage().find(item => item.id === id) || null;
}

function update(id, payload) {
  const items = getStorage();
  const idx = items.findIndex(item => item.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...payload, id: items[idx].id };
  setStorage(items);
  return items[idx];
}

function remove(id) {
  const items = getStorage();
  const filtrado = items.filter(item => item.id !== id);
  if (filtrado.length === items.length) return false;
  setStorage(filtrado);
  return true;
}

function initMocks() {
  if (getStorage().length === 0) {
    setStorage([gerarMock(), gerarMock(), gerarMock()]);
  }
}
