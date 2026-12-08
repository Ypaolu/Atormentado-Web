# Atormentado - Virtual Tabletop (VTT)
> **Projeto de Portfólio (PAC VII/VIII - 2026)** | *Centro Universitário Católica de Santa Catarina*

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![Firebase](https://img.shields.io/badge/firebase-ffca28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Konva.js](https://img.shields.io/badge/Konva.js-0D1117?style=for-the-badge&logo=javascript&logoColor=yellow)](https://konvajs.org/)

## Sobre o Projeto
O ecossistema dos Role Playing Games (RPGs) de mesa tem passado por uma profunda transformação digital. O **Atormentado** é uma solução tecnológica projetada especificamente para o sistema brasileiro **Tormenta20**. 

Originalmente concebido como um aplicativo Android (Flutter), este projeto documenta a migração e evolução do software para uma plataforma **Web completa e leve** (usando Node, JS e CSS), integrando um ambiente de **Mesa Virtual Sincronizada (VTT)** em tempo real. 

## O Problema e a Necessidade de Mercado
O Tormenta20 é um sistema mecanicamente denso. Soluções atuais de mercado falham em dois extremos:
1. São **pesadas e complexas** (ex: Roll20, Foundry VTT), exigindo horas de configuração.
2. São **leves, mas sem automação** (ex: Owlbear Rodeo), obrigando os jogadores a calcular regras complexas manualmente.

O *Atormentado* oferece uma experiência **"Plug and Play"**: regras já embutidas, front-end construído em JS/CSS para máxima responsividade e renderização vetorial leve rodando direto no navegador.

## Arquitetura e Tecnologias
O sistema adota um padrão cliente-servidor orientado a eventos:
* **Front-end:** Estruturado de forma leve e nativa com HTML, CSS e **JavaScript**, responsável pela interface de usuário e cálculo das regras do Tormenta20.
* **Motor Gráfico (Konva.js):** Renderiza polígonos e imagens de alta performance diretamente na tag `<canvas>`, operando em um sistema de camadas (Fundo, Tokens, Grid) para poupar uso de CPU.
* **Back-end e Serviços:** Ambiente orquestrado em **Node.js**.
* **Sincronização P2P (Firebase Realtime Database):** Barramento de conexão via WebSockets que garante latência inferior a 120ms na propagação das coordenadas XY dos *tokens*.
* **Persistência de Dados (Cloud Firestore):** Banco de dados NoSQL utilizado para armazenamento relacional (Contas, Fichas salvas e Hub de Comunidade).

## Principais Funcionalidades Planejadas
- [x] **Automação de Fichas:** Cálculo automático de perícias, PM/PV, bônus de equipamento e modificadores.
- [x] **Canvas VTT:** Renderização de mapas e manipulação Drag-and-Drop de miniaturas.
- [x] **Sincronização Realtime:** Movimentação refletida instantaneamente via Firebase com proteção anti-cheat.
- [x] **Hub de Comunidade:** Marketplace interno para publicação e uso de *Homebrews*.

## Status e Cronograma (Roadmap PAC 8)
- **Semanas 1-4:** Tradução da lógica Mobile (Flutter) para o novo ecossistema Web (Node/JS/CSS).
- **Semanas 5-8:** Integração da engine Konva.js ao projeto.
- **Semanas 9-12:** Configuração da concorrência e travas lógicas via Firebase RTDB.
- **Semanas 13-16:** Estruturação do hub de comunidade (CRUD Firestore).
- **Semanas 17-20:** Testes de usabilidade (SUS), testes de rede e deploy final.

---
*Desenvolvido por Paulo Henrique Vidal Assis de Paula.*
