# Atividade React — Hook useEffect

## Sobre o projeto

Esta atividade foi desenvolvida com React e tem como objetivo praticar a utilização do Hook `useEffect`, compreendendo como executar efeitos colaterais em componentes funcionais.

Os exercícios abordam temporizadores, eventos do navegador, atualização de estados e consumo de uma API externa.

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- Vite
- API de Localidades do IBGE

## Exercícios desenvolvidos

### Exercício 1 — Exemplos de useEffect

Apresenta diferentes formas de utilização do `useEffect`:

- Execução sem array de dependências.
- Execução somente na montagem do componente.
- Execução condicionada à alteração de uma dependência.
- Utilização de função de limpeza (*cleanup*).

### Exercício 2 — Dimensões da tela

Utiliza o evento `resize` do navegador para identificar e atualizar a largura e a altura da janela.

Também utiliza uma função de limpeza para remover o evento quando o componente é desmontado.

### Exercício 3 — Nome com atraso

Utiliza `setTimeout` para exibir o nome após três segundos, demonstrando a execução de uma ação temporizada dentro do `useEffect`.

### Exercício 4 — Lista com intervalo

Utiliza `setInterval` para adicionar novos itens a uma lista em intervalos de dois segundos, interrompendo a atualização ao atingir dez itens.

### Exercício 5 — Estados brasileiros com API do IBGE

Realiza uma requisição à API de Localidades do IBGE para obter os estados brasileiros.

Os dados são exibidos em uma lista contendo nome, sigla e região de cada estado.

## Estrutura do projeto

```text
atividade-react-useeffect/
├── package.json
├── vite.config.js
├── index.html
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── styles.css
    ├── App.jsx
    └── components/
        ├── Exercicio1.jsx
        ├── DimensoesTela.jsx
        ├── NomeComDelay.jsx
        ├── ListaComIntervalo.jsx
        └── EstadosIBGE.jsx
```

## Como executar o projeto

É necessário ter Node.js e npm instalados.

1. Clone o repositório:

```bash
git clone https://github.com/alicen-art/portfolio-academico.git
```

2. Entre na pasta do projeto:

```bash
cd portfolio-academico/atividade-react-useeffect
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse no navegador o endereço local indicado pelo Vite.

## Aprendizados

A atividade permite praticar o gerenciamento de efeitos colaterais com `useEffect`, o controle de estados com `useState`, o uso de temporizadores, o tratamento de eventos e a integração com APIs externas.

---

Atividade desenvolvida para fins acadêmicos.
