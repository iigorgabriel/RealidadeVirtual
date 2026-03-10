/**
 * App VR - CRUD automático com lista 3D dentro do VR
 * Obturador (reticle) + gaze 2 segundos para interagir
 */

document.addEventListener('DOMContentLoaded', function () {
  initMocks();

  let selectedId = null;
  let listaVisivel = false;

  function atualizarLista3D() {
    if (listaVisivel) {
      renderizarLista3D(getAll(), selectedId);
    }
  }

  function abrirLista3D() {
    listaVisivel = true;
    renderizarLista3D(getAll(), selectedId);
  }

  function fecharLista3D() {
    listaVisivel = false;
    esconderLista3D();
  }

  // Inicial
  const items = getAll();
  const scene = document.querySelector('a-scene');
  if (scene && scene.hasLoaded) {
    atualizarCenaCompleta(items, null);
  } else {
    scene.addEventListener('loaded', () => atualizarCenaCompleta(items, null));
  }

  // Clique/gaze (2s) na cena 3D
  scene.addEventListener('click', function (evt) {
    let el = evt.detail.target;
    if (!el && evt.detail.intersection?.object?.el) {
      el = evt.detail.intersection.object.el;
    }
    if (!el || !el.getAttribute) return;

    // Botão Fechar lista
    let action = el.getAttribute('data-action');
    if (!action) {
      let p = el.parentEl;
      while (p) {
        if (p.getAttribute && p.getAttribute('data-action')) {
          action = p.getAttribute('data-action');
          break;
        }
        p = p.parentEl;
      }
    }
    if (action === 'fechar-lista') {
      fecharLista3D();
      return;
    }

    // Botão do painel 3D
    if (action) {
      if (action === 'criar') {
        const novo = create({});
        adicionarItemNaCena(novo, getAll().length);
      } else if (action === 'listar') {
        abrirLista3D();
      } else if (action === 'editar') {
        if (selectedId) {
          const item = getById(selectedId);
          if (item) {
            const novoNome = getRandomDifferentName(item.nome);
            update(selectedId, { nome: novoNome });
            atualizarCenaCompleta(getAll(), selectedId);
            atualizarLista3D();
          }
        }
      } else if (action === 'excluir') {
        if (selectedId) {
          remove(selectedId);
          selectedId = null;
          atualizarCenaCompleta(getAll(), null);
          fecharLista3D();
        }
      }
      return;
    }

    // Clique em árvore ou item da lista 3D = seleciona
    let id = el.getAttribute('data-id');
    if (!id) {
      let p = el.parentEl;
      while (p) {
        if (p.getAttribute && p.getAttribute('data-id')) {
          id = p.getAttribute('data-id');
          break;
        }
        p = p.parentEl;
      }
    }
    if (id) {
      const item = getById(id);
      if (item) {
        selectedId = id;
        atualizarCenaCompleta(getAll(), selectedId);
        atualizarLista3D();
        if (!listaVisivel) abrirLista3D();
      }
    }
  });
});
