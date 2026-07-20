# 🌳 Árvore de Categorias

Aplicação React desenvolvida para um desafio Front-end Júnior envolvendo consumo de API e construção de estrutura hierárquica.

A aplicação consome os dados através de `fetch` e transforma a lista flat recebida da API em uma árvore de categorias utilizando os campos `id` e `parentId`.

Foi utilizado um mapa de referências para organizar os relacionamentos entre os itens, permitindo a criação de níveis ilimitados de categorias.

A interface utiliza componentes React com renderização recursiva para exibir pais, filhos e descendentes.

Também foram tratados estados de carregamento, erros de requisição, lista vazia e categorias órfãs.

Funcionalidades extras implementadas: expansão/recolhimento dos nós e contagem de descendentes por categoria.

## Como executar

```bash
npm install
npm run dev
```
