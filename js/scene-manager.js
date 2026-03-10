/**
 * Fazenda Virtual - Desenha árvores na cena 3D (A-Frame).
 * Cada árvore = tronco (cilindro marrom) + copa (cone ou esfera verde).
 */

const BASE_Y = 0;
const N_LINHAS = 4;
const LINHAS_Z = [2.5, 1.2, -1.2, -2.5];
const X_MIN = 2.2;
const X_MAX = 5;
const ESPACO_X = 0.9;

function getContainer(scene) {
  if (typeof scene === 'string') {
    const sceneEl = document.querySelector(scene);
    return sceneEl ? sceneEl.querySelector('#container-itens') : document.querySelector('#container-itens');
  }
  const sceneEl = document.querySelector('a-scene');
  return sceneEl ? sceneEl.querySelector('#container-itens') : null;
}

function posicaoParaIndice(i, total) {
  if (total <= 0) return { x: 3.5, y: BASE_Y, z: 0 };
  const porLinha = Math.max(1, Math.ceil(total / N_LINHAS));
  const lin = Math.floor(i / porLinha) % N_LINHAS;
  const col = i % porLinha;
  const z = LINHAS_Z[lin];
  const x = porLinha === 1 ? (X_MIN + X_MAX) / 2 : X_MIN + col * (X_MAX - X_MIN) / (porLinha - 1);
  return { x, y: BASE_Y, z };
}

function criarArvore(item, index, total, selectedId) {
  const pos = posicaoParaIndice(index, total);
  const el = document.createElement('a-entity');
  el.setAttribute('class', 'clickable item-3d arvore');
  el.setAttribute('data-id', item.id);
  el.setAttribute('position', { x: pos.x, y: pos.y, z: pos.z });
  const selecionada = selectedId === item.id;

  // Tronco (cilindro marrom)
  const tronco = document.createElement('a-cylinder');
  tronco.setAttribute('radius', 0.08);
  tronco.setAttribute('height', 0.4);
  tronco.setAttribute('position', { x: 0, y: 0.2, z: 0 });
  tronco.setAttribute('material', { color: '#5D4037', roughness: 0.9 });
  tronco.setAttribute('class', 'clickable');
  el.appendChild(tronco);

  // Copa - formato depende do tipo (cor mais clara se selecionada)
  const corCopa = selecionada ? '#FFEB3B' : item.cor;
  const copa = document.createElement('a-entity');
  copa.setAttribute('class', 'clickable');
  if (item.tipo === 'pinheiro') {
    const cone = document.createElement('a-cone');
    cone.setAttribute('radius-bottom', 0.35);
    cone.setAttribute('radius-top', 0.02);
    cone.setAttribute('height', 0.6);
    cone.setAttribute('position', { x: 0, y: 0.7, z: 0 });
    cone.setAttribute('material', { color: corCopa, roughness: 0.9 });
    copa.appendChild(cone);
  } else if (item.tipo === 'palmeira') {
    const esfera = document.createElement('a-sphere');
    esfera.setAttribute('radius', 0.25);
    esfera.setAttribute('position', { x: 0, y: 0.55, z: 0 });
    esfera.setAttribute('material', { color: corCopa, roughness: 0.9 });
    copa.appendChild(esfera);
  } else {
    const esfera = document.createElement('a-sphere');
    esfera.setAttribute('radius', 0.4);
    esfera.setAttribute('position', { x: 0, y: 0.6, z: 0 });
    esfera.setAttribute('material', { color: corCopa, roughness: 0.9 });
    copa.appendChild(esfera);
  }
  el.appendChild(copa);

  // Nome acima da árvore (maior)
  const text = document.createElement('a-text');
  text.setAttribute('value', item.nome);
  text.setAttribute('position', { x: 0, y: 1.2, z: 0 });
  text.setAttribute('align', 'center');
  text.setAttribute('width', 5);
  text.setAttribute('color', '#1B5E20');
  el.appendChild(text);

  return el;
}

function renderizarCena(items, selectedId) {
  const container = getContainer('#scene');
  if (!container) return;
  container.innerHTML = '';
  items.forEach((item, i) => {
    const el = criarArvore(item, i, items.length, selectedId);
    container.appendChild(el);
  });
}

function adicionarItemNaCena(item, total) {
  const container = getContainer('#scene');
  if (!container) return;
  const el = criarArvore(item, total - 1, total, null);
  container.appendChild(el);
}

function removerItemDaCena(id) {
  const container = getContainer('#scene');
  if (!container) return;
  const el = container.querySelector(`[data-id="${id}"]`);
  if (el) el.remove();
}

function atualizarItemNaCena(id, payload, index, total) {
  const container = getContainer('#scene');
  if (!container) return;
  const el = container.querySelector(`[data-id="${id}"]`);
  if (!el) return;
  const pos = posicaoParaIndice(index, total);
  el.setAttribute('position', { x: pos.x, y: pos.y, z: pos.z });
  // Atualizar cor da copa e texto
  const copa = el.querySelector('a-cone') || el.querySelector('a-sphere');
  if (copa) copa.setAttribute('material', { color: payload.cor || '#2E7D32', roughness: 0.9 });
  const text = el.querySelector('a-text');
  if (text && payload.nome) text.setAttribute('value', payload.nome);
}

function atualizarCenaCompleta(items, selectedId) {
  renderizarCena(items, selectedId || null);
}

/** Lista 3D dentro do VR - painel com itens clicáveis */
function renderizarLista3D(items, selectedId) {
  const container = document.querySelector('#lista-3d-container');
  if (!container) return;
  container.innerHTML = '';
  const listEl = document.createElement('a-entity');
  listEl.setAttribute('position', { x: -2.5, y: 1, z: 0 });
  listEl.setAttribute('visible', true);
  // Fundo do painel da lista
  const fundo = document.createElement('a-plane');
  fundo.setAttribute('width', 1.2);
  fundo.setAttribute('height', 2);
  fundo.setAttribute('color', '#FFFEF9');
  fundo.setAttribute('position', { x: 0, y: 0, z: 0 });
  listEl.appendChild(fundo);
  // Título (maior)
  const titulo = document.createElement('a-text');
  titulo.setAttribute('value', 'Lista de árvores');
  titulo.setAttribute('position', { x: 0, y: 0.85, z: 0.02 });
  titulo.setAttribute('align', 'center');
  titulo.setAttribute('width', 2.5);
  titulo.setAttribute('color', '#1B5E20');
  listEl.appendChild(titulo);
  // Botão Fechar
  const btnFechar = document.createElement('a-entity');
  btnFechar.setAttribute('class', 'clickable');
  btnFechar.setAttribute('data-action', 'fechar-lista');
  btnFechar.setAttribute('position', { x: 0.45, y: 0.85, z: 0.02 });
  btnFechar.setAttribute('geometry', 'primitive: plane; width: 0.15; height: 0.12');
  btnFechar.setAttribute('material', 'color: #e74c3c');
  const txtFechar = document.createElement('a-text');
  txtFechar.setAttribute('value', 'X');
  txtFechar.setAttribute('align', 'center');
  txtFechar.setAttribute('width', 0.2);
  txtFechar.setAttribute('color', '#fff');
  txtFechar.setAttribute('position', { x: 0, y: 0, z: 0.01 });
  btnFechar.appendChild(txtFechar);
  listEl.appendChild(btnFechar);
  // Itens (nomes maiores e mais legíveis)
  const maxItens = Math.min(items.length, 8);
  items.slice(0, maxItens).forEach((item, i) => {
    const y = 0.55 - i * 0.22;
    const itemEl = document.createElement('a-entity');
    itemEl.setAttribute('class', 'clickable');
    itemEl.setAttribute('data-id', item.id);
    itemEl.setAttribute('position', { x: 0, y, z: 0.02 });
    itemEl.setAttribute('geometry', 'primitive: plane; width: 1.1; height: 0.2');
    itemEl.setAttribute('material', { color: item.id === selectedId ? '#81c784' : '#e8f5e9' });
    const txt = document.createElement('a-text');
    txt.setAttribute('value', item.nome);
    txt.setAttribute('align', 'center');
    txt.setAttribute('width', 3);
    txt.setAttribute('color', item.id === selectedId ? '#fff' : '#111');
    txt.setAttribute('position', { x: 0, y: 0, z: 0.01 });
    itemEl.appendChild(txt);
    listEl.appendChild(itemEl);
  });
  container.appendChild(listEl);
}

function esconderLista3D() {
  const container = document.querySelector('#lista-3d-container');
  if (container) container.innerHTML = '';
}
