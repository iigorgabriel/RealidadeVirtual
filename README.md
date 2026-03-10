# Fazenda Virtual - CRUD de Árvores em VR e AR

Atividade U1A1 - CRUD em Realidade Virtual e Realidade Aumentada usando **A-Frame** e **AR.js**.

## Objetivo

CRUD funcional em um ambiente de **fazenda virtual**: plantar, listar, editar e cortar árvores na cena 3D.
- **Create (POST)**: plantar nova árvore (aparece na cena)
- **Read (GET)**: listar todas as árvores no painel e na cena
- **Update (PUT)**: editar nome, tipo ou cor da árvore
- **Delete (DELETE)**: cortar/remover árvore da cena e do armazenamento

## Requisitos atendidos

- Armazenamento em **LocalStorage**
- **Mocks** de dados aleatórios (inicialização com árvores: Macieira, Pinheiro, etc.)
- Verbos HTTP aplicados: POST (criar), GET (listar), PUT (atualizar), DELETE (remover)
- **A-Frame** (VR) e **AR.js** (AR)
- Interação por **clique** (e cursor/raycaster no VR) e **interface HTML** (formulário e botões)
- Lista virtual atualizada a cada inserção, edição e remoção

## Estrutura do projeto

```
RealidadeVirtual/
├── index.html      # Modo VR (A-Frame) - Fazenda com árvores
├── ar.html         # Modo AR (A-Frame + AR.js, marcador HIRO)
├── css/
│   └── style.css   # Layout: painel à esquerda, cena 3D à direita
├── js/
│   ├── crud.js         # API CRUD (árvores) + LocalStorage + mocks
│   ├── scene-manager.js # Desenho das árvores 3D (tronco + copa)
│   ├── app.js          # Lógica VR (formulário + clique na árvore)
│   └── app-ar.js       # Lógica AR
└── README.md
```

## Como rodar

### Local

1. Servir os arquivos por HTTP (necessário para A-Frame/AR e câmera).
2. Exemplo com Node:
   ```bash
   npx serve .
   ```
   Ou com Python:
   ```bash
   python -m http.server 8080
   ```
3. Abrir no navegador:
   - **VR**: `http://localhost:8080` (ou a porta usada)
   - **AR**: mesmo servidor, de preferência em dispositivo móvel com câmera; usar o marcador [HIRO](https://ar-js-org.github.io/AR.js-Docs/marker-based/)

### GitHub Codespaces

1. Abra o repositório no GitHub e inicie um Codespace.
2. No terminal do Codespace:
   ```bash
   npx serve . -p 3000
   ```
3. Use “Ports” para abrir a porta 3000 e acessar a URL pública.
4. **VR**: abra a URL no navegador.
5. **AR**: use a URL no celular (HTTPS pode ser necessário para câmera).

## Uso

- **Plantar (POST)**: preencha nome, descrição, tipo (Pinheiro / Frutífera / Palmeira) e cor da copa; clique em “Plantar (POST)”. A árvore aparece na fazenda.
- **Listar (GET)**: a lista no painel e as árvores na cena mostram todos os itens.
- **Editar (PUT)**: clique em “Editar (PUT)” na lista ou **clique em uma árvore na cena**; altere e “Salvar (PUT)”.
- **Cortar (DELETE)**: “Excluir (DELETE)” na lista; a árvore some da cena e do armazenamento.

## Tecnologias

- [A-Frame](https://aframe.io/) (Realidade Virtual)
- [AR.js](https://ar-js-org.github.io/AR.js/) (Realidade Aumentada, marcador HIRO)
- LocalStorage para persistência
- JavaScript (sem framework)

## Entrega

- Repositório no GitHub com este código
- Projeto rodando no GitHub Codespaces (servir com `npx serve . -p 3000`)
- Demonstração do CRUD em VR (index.html) e em AR (ar.html + marcador HIRO)
