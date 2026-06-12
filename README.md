# 🏎️ Mario Kart.JS - Simulador de Corridas com Node.js

![Mario Kart](docs/header.gif)

Projeto desenvolvido como desafio prático do **Módulo I: Fundamentos Node.js do curso de Formação Node.js Fundamentals** da [DIO.me](https://web.dio.me/). A aplicação simula corridas inspiradas na franquia Mario Kart, utilizando JavaScript e Node.js para implementar regras, atributos dos personagens, mecânicas de pista e sistema de pontuação.

### Status do Projeto: ✅ Concluído

<br>

## 📋 Sobre o Projeto

O **Mario Kart.JS** é um simulador de corridas baseado em turnos onde dois personagens disputam uma corrida composta por diferentes tipos de desafios.

Cada personagem possui atributos próprios de velocidade, manobrabilidade e poder. Durante a corrida, eventos aleatórios determinam qual atributo será utilizado em cada rodada, influenciando diretamente o resultado da disputa.

### Objetivo

Praticar conceitos fundamentais e regras de negócio utilizando JavaScript e Node.js:

- Estruturas condicionais
- Estruturas de repetição
- Funções
- Objetos JavaScript
- Módulos ES Modules
- Aleatoriedade
- Manipulação de dados
- Simulação de eventos
- Execução com Node.js

### Problema Resolvido

O projeto demonstra como transformar regras de um jogo em algoritmos executáveis, aplicando conceitos de programação para criar uma experiência interativa baseada em lógica e probabilidade.

<br>

## ✨ Funcionalidades

### Funcionalidades Implementadas

- [x] Seleção de dois personagens para corrida
- [x] Sistema de atributos individuais
- [x] Geração aleatória de pistas
- [x] Sistema de dados de seis lados
- [x] Mecânica de reta
- [x] Mecânica de curva
- [x] Mecânica de confronto
- [x] Sistema de pontuação
- [x] Prevenção de pontuação negativa
- [x] Determinação automática do vencedor
- [x] Simulação completa via terminal

<br>

## 🛠️ Tecnologias Utilizadas

### Back-end

![Stack Backend](https://skillicons.dev/icons?i=nodejs,javascript)

### Ferramentas

![Tools](https://skillicons.dev/icons?i=vscode,git,github,npm)

<br>

## 🏗️ Arquitetura do Projeto

O projeto segue uma arquitetura procedural baseada em módulos JavaScript.

Principais características:

- Modelagem de personagens através de objetos
- Simulação baseada em eventos aleatórios
- Separação da lógica de corrida
- Gerenciamento de estados durante as rodadas
- Execução via terminal Node.js

<br>

## 📂 Estrutura de Diretórios

```text
mario-kart-s/
│
├── src/                       # Código-fonte da aplicação
│   ├── index.js               # Arquivo principal
│   ├── players.js             # Definição dos personagens
│   ├── race.js                # Regras e lógica da corrida
│   └── utils.js               # Funções auxiliares
│
├── docs/                      # Documentação do projeto
│   ├── header.gif             # Banner principal
│   └── players/               # Personagens
│
├── package.json               # Dependências e scripts
├── .env-example               # Exemplo de configuração das variáveis de ambiente
├── .gitignore                 # Evitar versionamento de informações específicas do projeto
└── README.md
```

<br>

## ⚙️ Pré-requisitos

Antes de iniciar, você precisará ter instalado:

- [Git (recomendado)](https://git-scm.com/install//windows)
- [Visual Studio Code (recomendado)](https://code.visualstudio.com/)
- [Node.js (versão 18 ou superior) + NPM](https://nodejs.org/pt-br)

<br>

## 🚀 Como Executar

### 1. Clonar o Repositório

```bash
git clone https://github.com/DevJoaoVitorB/mario-kart-simulator.git
```

### 2. Entrar na Pasta

```bash
cd mario-kart-simulator
```

### 3. Configurar Variáveis de Ambiente

Crie o arquivo `.env` a partir do modelo disponível:

```bash
cp .env-example .env
```

No Windows:

```powershell
copy .env-example .env
```

ou

```powershell
Copy-Item .env-example .env
```

Configure suas credenciais:

```env
PLAYER1=MARIO
PLAYER2=BOWSER
```

### 4. Executar o Projeto

```bash
npm run dev
```

<br>

## 🎮 Personagens Disponíveis

### 🍄 Mario

![Mario](docs/players/mario.gif)

- **Velocidade:** 4
- **Manobrabilidade:** 3
- **Poder:** 3

### 👑 Peach

![Peach](docs/players/peach.gif)

- **Velocidade:** 3
- **Manobrabilidade:** 4
- **Poder:** 3

### 🦖 Yoshi

![Yoshi](docs/players/yoshi.gif)

- **Velocidade:** 2
- **Manobrabilidade:** 4
- **Poder:** 3

### 🐢 Bowser

![Bowser](docs/players/bowser.gif)

- **Velocidade:** 5
- **Manobrabilidade:** 2
- **Poder:** 5

### 🟢 Luigi

![Luigi](docs/players/luigi.gif)

- **Velocidade:** 3
- **Manobrabilidade:** 4
- **Poder:** 4

### 🦍 Donkey Kong

![Donkey Kong](docs/players/dk.gif)

- **Velocidade:** 2
- **Manobrabilidade:** 2
- **Poder:** 5

<br>

## 🕹️ Mecânicas da Corrida

### Sistema de Rodadas

- Total de 5 rodadas por corrida
- Cada rodada sorteia um tipo de pista

Ao final das cinco rodadas:

- O jogador com maior pontuação vence a corrida
- Em caso de empate, a corrida termina empatada

### Tipos de Blocos

#### 🛣️ RETA

- Dado de 6 lados + Velocidade
- Maior resultado recebe 1 ponto

#### ↪️ CURVA

- Dado de 6 lados + Manobrabilidade
- Maior resultado recebe 1 ponto

#### ⚔️ CONFRONTO

- Dado de 6 lados + Poder
- O perdedor perde 1 ponto
- A pontuação nunca pode ficar negativa

<br>

## 👨‍💻 Autor

| **DevJoaoVitorB** |
| ----------------- |
| ![Foto de Perfil - DevJoaoVitorB](https://avatars.githubusercontent.com/u/182047578?s=100&v=4) |
| [![GitHub](https://skillicons.dev/icons?i=github)](https://github.com/DevJoaoVitorB) [![Linkedin](https://skillicons.dev/icons?i=linkedin)](https://www.linkedin.com/in/devjoaovitorb) |
