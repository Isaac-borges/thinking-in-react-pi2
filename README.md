# Produtos Web

Projeto acadêmico desenvolvido com base na metodologia [Thinking in React](https://pt-br.react.dev/learn/thinking-in-react), apresentada na documentação oficial do React.

## Objetivo

Implementar uma aplicação web de consulta de produtos, aplicando conceitos de componentização, gerenciamento de estados, tipagem estática e fluxo unidirecional de dados.

## Integrantes

- Isaac Borges Laranjeira
- Paulo Gabriel Pereira e Silva

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- CSS Modules
- Git e GitHub

## Funcionalidades

- Listagem de produtos por categoria.
- Pesquisa de produtos pelo nome.
- Filtragem de produtos disponíveis em estoque.
- Identificação visual de produtos indisponíveis.
- Atualização dinâmica da interface.

## Thinking in React

O desenvolvimento do projeto segue as cinco etapas propostas pela documentação oficial do React:

1. Dividir a interface em uma hierarquia de componentes.
2. Construir uma versão estática da aplicação.
3. Identificar a representação mínima do estado.
4. Identificar onde o estado deve residir.
5. Adicionar o fluxo inverso de dados.

## Componentes

| Componente | Responsabilidade |
|---|---|
| `App` | Componente principal da aplicação. |
| `FilterableProductTable` | Gerenciamento dos estados e composição dos componentes. |
| `SearchBar` | Pesquisa e filtragem por disponibilidade. |
| `ProductTable` | Filtragem e renderização dos produtos. |
| `ProductCategoryRow` | Exibição das categorias. |
| `ProductRow` | Exibição das informações de cada produto. |

## Estrutura do projeto

```text
src/
├── components/
│   ├── FilterableProductTable.tsx
│   ├── ProductCategoryRow.tsx
│   ├── ProductRow.tsx
│   ├── ProductTable.tsx
│   └── SearchBar.tsx
├── data/
│   └── products.ts
├── styles/
│   └── Products.module.css
├── types/
│   └── Product.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Git

### Clonar o repositório

```bash
git clone https://github.com/Isaac-borges/thinking-in-react-pi2.git
cd thinking-in-react-pi2
```

### Instalar as dependências

```bash
npm install
```

### Executar a aplicação

```bash
npm run dev
```

### Gerar a build de produção

```bash
npm run build
```

### Verificar a qualidade do código

```bash
npm run lint
```

## Deploy

A aplicação será disponibilizada publicamente após a conclusão do deploy.

## Relato de aprendizado

O relato de aprendizado da dupla está disponível em [docs/relato-de-aprendizado.md](./docs/relato-de-aprendizado.md).

## Referências

- [Thinking in React](https://pt-br.react.dev/learn/thinking-in-react)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)

---

Projeto desenvolvido por Isaac Borges Laranjeira e Paulo Gabriel Pereira e Silva para fins acadêmicos.
