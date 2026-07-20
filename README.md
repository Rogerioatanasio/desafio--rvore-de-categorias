# Árvore de Categorias

## Como executar

Instale as dependências:

npm install

Execute o projeto:

npm run dev

## Decisões técnicas

A aplicação consome a API de categorias utilizando fetch.

Os dados retornados em formato flat são transformados em uma estrutura hierárquica usando os campos id e parentId.

Foi utilizado um mapa de referências para encontrar os pais de cada categoria e montar a árvore sem duplicações.

A interface foi construída com componentes React recursivos, permitindo exibir níveis ilimitados de categorias.

Também foram tratados estados de carregamento, erros de requisição, listas vazias e categorias órfãs.

Foi implementada a funcionalidade extra de expandir e recolher nós da árvore.