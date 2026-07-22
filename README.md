# Chevrolet Landing Page

> Projeto de estudo para aprender novas técnicas de desenvolvimento de landing pages profissionais, criação de interfaces modernas e uso de IA como apoio no processo de desenvolvimento.

---

## O que é a Chevrolet Landing Page?

A **Chevrolet Landing Page** é um projeto frontend inspirado na experiência digital da Chevrolet e da concessionária Viamar. A aplicação foi criada para explorar a construção de páginas automotivas modernas, responsivas e visualmente atraentes.

A página apresenta modelos de veículos, produtos de pós-venda e unidades da concessionária. O projeto também conta com páginas dedicadas ao Chevrolet Spark e ao Chevrolet Camaro, combinando imagens, informações dos veículos e experiências visuais próprias para cada modelo.

---

## Como funciona?

1. **A aplicação é desenvolvida em React**, com componentes responsáveis por diferentes seções da interface.

2. **A navegação utiliza React Router**, permitindo acessar a página inicial e as páginas individuais dos veículos sem recarregar a aplicação.

3. **Os veículos são organizados em carrosséis por categoria**, incluindo elétricos, SUVs, esportivos, hatches, sedãs, picapes e seminovos.

4. **A seção de localização utiliza mapas interativos**, exibindo as unidades da Viamar com React Leaflet e OpenStreetMap.

5. **A estilização é feita com CSS modularizado por componente**, facilitando a manutenção e a criação de identidades visuais específicas para cada página.

6. **O Vite gerencia o ambiente de desenvolvimento e a build**, oferecendo inicialização rápida e atualização instantânea durante a edição.

---

## Funcionalidades

- Landing page institucional da Chevrolet/Viamar
- Hero com animação baseada na rolagem da página
- Catálogo de veículos separado por categorias
- Carrosséis interativos de modelos Chevrolet
- Páginas individuais para Chevrolet Spark e Chevrolet Camaro
- Seção de produtos e acessórios de pós-venda
- Mapa interativo com unidades da concessionária
- Abertura de rotas das unidades no Google Maps
- Navegação entre páginas com React Router
- Layout responsivo para diferentes tamanhos de tela
- Cabeçalho e rodapé reutilizáveis

---

## Stack

| Camada | Tecnologia |
|---|---|
| Linguagem | JavaScript (JSX) |
| Biblioteca | React 19 |
| Rotas | React Router 7 |
| Mapas | Leaflet / React Leaflet |
| UI / Estilos | CSS 3 |
| Build | Vite 8 |
| Qualidade de código | ESLint 10 |
| Gerenciador de pacotes | npm |

---

## Estrutura do projeto

```text
src/
  assets/
    cars/
    icons/
    products/
  components/
    Footer/
    Header/
    Hero/
    Location/
    PostSale/
    Vehicles/
  pages/
    Camaro/
    Spark/
  App.jsx
  main.jsx
  index.css
public/
```

Principais convenções:

- `assets`: imagens dos veículos, produtos, ícones e identidade visual
- `components`: seções e elementos reutilizáveis da aplicação
- `pages`: páginas dedicadas aos modelos Chevrolet
- `App.jsx`: definição da estrutura principal e das rotas
- `main.jsx`: inicialização da aplicação React
- `index.css`: estilos globais do projeto
- `public`: arquivos estáticos públicos

---

## Por que foi desenvolvido?

Este projeto foi criado para o estudo de novas técnicas de desenvolvimento de landing pages profissionais usando inteligência artificial como apoio durante o processo de criação.

Os principais objetivos são praticar:

- Desenvolvimento de interfaces modernas e profissionais com React
- Aplicação de técnicas atuais de design para o mercado automotivo
- Criação de experiências visuais específicas para diferentes produtos
- Organização de componentes e páginas reutilizáveis
- Desenvolvimento de layouts responsivos e interativos
- Uso de IA como ferramenta auxiliar para design, conteúdo e desenvolvimento
- Integração de mapas, rotas e elementos externos em uma landing page

---

## Próximos passos

Algumas evoluções planejadas:

- [ ] Finalizar uma página individual para cada veículo do catálogo
- [ ] Aplicar as técnicas de design mais atuais do mercado em cada página
- [ ] Criar experiências visuais próprias para cada modelo Chevrolet
- [ ] Adicionar rotas para todos os cards de veículos
- [ ] Aprimorar animações, transições e microinterações
- [ ] Revisar a responsividade completa para mobile, tablet e desktop
- [ ] Melhorar a acessibilidade e a navegação por teclado
- [ ] Adicionar testes para os principais componentes
- [ ] Otimizar imagens e o desempenho da aplicação
- [ ] Publicar o projeto em uma plataforma de hospedagem frontend

---

## Rodando o projeto

### Pré-requisitos

- Node.js instalado
- npm instalado

### Instalando dependências

```bash
npm install
```

### Executando em modo de desenvolvimento

```bash
npm run dev
```

A aplicação fica disponível, por padrão, em:

```text
http://localhost:5173
```

### Gerando a build de produção

```bash
npm run build
```

### Visualizando a build de produção

```bash
npm run preview
```

### Verificando a qualidade do código

```bash
npm run lint
```

---

## Scripts disponíveis

| Script | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build otimizada para produção |
| `npm run preview` | Executa localmente uma prévia da build |
| `npm run lint` | Analisa o código com ESLint |

---

## Aprendizados trabalhados

- Componentização de interfaces com React
- Organização de pastas em projetos frontend
- Navegação entre páginas com React Router
- Criação de landing pages profissionais e responsivas
- Desenvolvimento de carrosséis e interações visuais
- Integração de mapas com Leaflet e OpenStreetMap
- Aplicação de design voltado ao mercado automotivo
- Uso de IA como ferramenta auxiliar no processo de desenvolvimento
- Otimização e preparação de aplicações com Vite

---

<p align="center">Desenvolvido por <strong>Felipe Souza Moreira</strong></p>
