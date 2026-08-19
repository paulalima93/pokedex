# 📱 Projeto Pedagógico: Pokédex Mobile App

Este repositório contém uma aplicação Front-end avançada desenvolvida para fins educacionais. O projeto simula a interface de um aplicativo móvel e atua como uma introdução prática ao consumo de APIs RESTful, gerenciamento de estado assíncrono e técnicas modernas de renderização e layout.

## 🎯 Objetivos de Aprendizagem

Este projeto foca no desenvolvimento de lógicas de programação robustas e na construção de interfaces escaláveis, abordando:

### 🧱 HTML5 (Estrutura e Arquitetura de UI)
* **Controle de Viewport:** Implementação de regras restritivas (`user-scalable=no`) para mimetizar o comportamento e as proporções de aplicativos nativos.
* **Componentização Semântica:** Uso de tags como `<header>` e `<main>` para estruturar a interface de forma lógica.
* **Arquitetura de Modais:** Separação estrutural entre sobreposição (overlay escurecido) e conteúdo (card de informações) para correta gestão do eixo Z.
* **Controle de Inputs:** Utilização de `autocomplete="off"` para priorizar a interface gráfica customizada da busca.

### 🎨 CSS3 (Layout Fluido e Animações de UI)
* **Design System Centralizado:** Criação de variáveis (`:root`) para padronizar o esquema de cores e tipografias dinâmicas.
* **CSS Grid Adaptativo:** Utilização da função `repeat(auto-fill, minmax(...))` para gerar grades responsivas automáticas, sem dependência excessiva de Media Queries.
* **Posicionamento Avançado:** Aplicação prática de `position: sticky` para fixação de cabeçalhos e controle apurado de `z-index` em componentes sobrepostos.
* **Filtros e Efeitos Modernos:** Introdução ao `backdrop-filter` para criação de efeitos de desfoque (glassmorphism).
* **Transições Dinâmicas:** Implementação de gatilhos de transformação (`transform: translateY`) e animação de largura para construção de barras de estatísticas visuais.

### ⚙️ JavaScript (Assincronicidade e APIs)
* **Consumo de APIs RESTful:** Utilização da Fetch API moderna com `async` / `await` para requisitar dados em formato JSON (PokéAPI).
* **Tratamento de Exceções:** Implementação do fluxo `try / catch / finally` para gerenciamento seguro de falhas de rede e controle do estado de carregamento (Loaders).
* **Otimização de DOM:** Uso avançado de `DocumentFragment` para renderizar grandes volumes de dados na tela de forma otimizada, evitando múltiplos repaints do navegador.
* **Manipulação de Arrays (High-Order Functions):** Processamento de dados complexos utilizando `.map()` para padronização de objetos e `.filter()` integrado a eventos de `input` para busca em tempo real.
* **Injeção Dinâmica de Estilos:** Controle do CSS via JavaScript para colorir elementos e preencher barras de status dinamicamente com base nas propriedades numéricas retornadas pela API.
* **Manipulação de Strings:** Formatação técnica de dados utilizando o método `.padStart()` para garantir a consistência visual de identificadores.

## 🚀 Tecnologias e Ferramentas Utilizadas

* **HTML5**
* **CSS3**
* **JavaScript** (ES6+)
* **PokéAPI** (RESTful API externa)

## 📁 Estrutura do Projeto

```text
/
├── index.html
├── script.js
└── style.css
```

## 💻 Como Executar e Estudar

1. Faça o clone ou o download deste repositório para a sua máquina.
2. Abra o arquivo `index.html` em qualquer navegador web moderno. *Nota: Recomenda-se simular a visualização de dispositivos móveis através do DevTools (F12).*
3. **Análise de Rede:** Para compreender a assincronicidade, abra as Ferramentas de Desenvolvedor (F12) no navegador, acesse a aba **Network (Rede)**, recarregue a página e observe os pacotes JSON sendo recebidos da PokéAPI antes de a interface ser construída.