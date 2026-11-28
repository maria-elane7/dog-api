# Dog API

Projeto desenvolvido para praticar consumo de API e JavaScript, exibindo imagens aleatórias de cachorros por meio da [Dog CEO API](https://dog.ceo/dog-api/).

## Link do projeto: https://maria-elane7.github.io/dog-api/

## Funcionalidades

- Exibição de uma imagem aleatória de cachorro.
- Atualização da imagem ao clicar nela.
- Pesquisa de imagens por raça.
- Exibição do nome da raça encontrada.
- Tratamento para campo vazio e raça não encontrada.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- [Dog CEO API](https://dog.ceo/dog-api/)

## Como executar

Não é necessário instalar dependências ou executar um processo de build.

1. Faça o download ou clone este projeto.
2. Abra o arquivo `index.html` em um navegador.

Também é possível utilizar a extensão Live Server no VS Code:

1. Abra a pasta do projeto no VS Code.
2. Clique com o botão direito no arquivo `index.html`.
3. Selecione **Open with Live Server**.

## Como usar

- Clique na imagem para carregar outro cachorro aleatório.
- Digite o nome de uma raça no campo de pesquisa e clique em **Buscar**.
- Exemplos de raças aceitas pela API: `husky`, `pug`, `beagle`, `bulldog`.

## Estrutura do projeto

```text
dog-api/
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── dog.jpg
├── img-dog.png
├── index.html
└── README.md
```

## API utilizada

Imagem aleatória:

```text
https://dog.ceo/api/breeds/image/random
```

Imagem aleatória de uma raça:

```text
https://dog.ceo/api/breed/{raca}/images/random
```
