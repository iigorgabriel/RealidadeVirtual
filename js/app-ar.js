/**
 * App AR - CRUD na Realidade Aumentada (mesma lógica, cena dentro do marcador)
 */

document.addEventListener('DOMContentLoaded', function () {
  initMocks();
  const form = document.getElementById('form-crud');
  const inputId = document.getElementById('item-id');
  const inputNome = document.getElementById('nome');
  const inputDescricao = document.getElementById('descricao');
  const inputTipo = document.getElementById('tipo');
  const inputCor = document.getElementById('cor');
  const btnCancel = document.getElementById('btn-cancel');
  const lista = document.getElementById('lista-itens');
  const btnRefresh = document.getElementById('btn-refresh');

  function getPayload() {
    return {
      nome: inputNome.value.trim(),
      descricao: inputDescricao.value.trim(),
      tipo: inputTipo.value,
      cor: inputCor.value
    };
  }

  function limparForm() {
    inputId.value = '';
    inputNome.value = '';
    inputDescricao.value = '';
    inputTipo.value = 'frutifera';
    inputCor.value = '#2E7D32';
    btnCancel.style.display = 'none';
  }

  function renderLista() {
    const items = getAll();
    lista.innerHTML = items.map(item => `
      <li data-id="${item.id}">
        <span>${item.nome}</span>
        <div class="item-buttons">
          <button type="button" class="editar" data-id="${item.id}">Editar</button>
          <button type="button" class="excluir" data-id="${item.id}">Excluir</button>
        </div>
      </li>
    `).join('');
    lista.querySelectorAll('.editar').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = getById(btn.dataset.id);
        if (item) {
          inputId.value = item.id;
          inputNome.value = item.nome;
          inputDescricao.value = item.descricao || '';
          inputTipo.value = item.tipo;
          inputCor.value = item.cor;
          btnCancel.style.display = 'inline-block';
        }
      });
    });
    lista.querySelectorAll('.excluir').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Cortar esta árvore?')) {
          remove(btn.dataset.id);
          atualizarCenaCompleta(getAll());
          renderLista();
        }
      });
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const id = inputId.value;
    const payload = getPayload();

    if (id) {
      const updated = update(id, payload);
      if (updated) {
        atualizarCenaCompleta(getAll());
      }
    } else {
      const novo = create(payload);
      adicionarItemNaCena(novo, getAll().length);
    }
    limparForm();
    renderLista();
  });

  btnCancel.addEventListener('click', limparForm);
  btnRefresh.addEventListener('click', () => {
    renderLista();
    atualizarCenaCompleta(getAll());
  });

  const items = getAll();
  renderLista();
  const scene = document.querySelector('a-scene');
  if (scene && scene.hasLoaded) {
    atualizarCenaCompleta(items);
  } else {
    scene.addEventListener('loaded', () => atualizarCenaCompleta(items));
  }

  // Clique na parede (botões CRUD) ou em árvores (para óculos AR / toque)
  let modoExcluir = false;
  scene.addEventListener('click', function (evt) {
    const el = evt.detail.target;
    if (!el || !el.getAttribute) return;

    let action = el.getAttribute('data-action');
    if (!action && el.parentEl && el.parentEl.getAttribute) action = el.parentEl.getAttribute('data-action');
    if (action) {
      modoExcluir = false;
      if (action === 'criar') {
        limparForm();
        inputNome.focus();
      } else if (action === 'atualizar') {
        renderLista();
        atualizarCenaCompleta(getAll());
      } else if (action === 'excluir') {
        modoExcluir = true;
      }
      return;
    }

    let id = el.getAttribute('data-id');
    if (!id && el.parentEl && el.parentEl.getAttribute) id = el.parentEl.getAttribute('data-id');
    if (id) {
      const item = getById(id);
      if (!item) return;
      if (modoExcluir) {
        if (confirm('Cortar esta árvore?')) {
          remove(id);
          atualizarCenaCompleta(getAll());
          renderLista();
        }
        modoExcluir = false;
      } else {
        inputId.value = item.id;
        inputNome.value = item.nome;
        inputDescricao.value = item.descricao || '';
        inputTipo.value = item.tipo;
        inputCor.value = item.cor;
        btnCancel.style.display = 'inline-block';
      }
    }
  });
});
