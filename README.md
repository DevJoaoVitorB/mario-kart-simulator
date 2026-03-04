# 🏁 Desafio de Projeto DIO.me - Mario Kart.JS

![Mario Kart](./docs/header.gif)

## 🎯 Objetivo

Mario Kart é uma série de jogos de corrida desenvolvida e publicada pela
Nintendo.

Este projeto é um desafio simples do Curso **Formação Node.js Fundamentals – Módulo I: Fundamentos Node.js** da [DIO.me](https://web.dio.me/).

O objetivo é praticar JavaScript utilizando Node.js por meio da implementação da lógica de um simulador de corridas no estilo Mario Kart, respeitando regras e mecânicas previamente definidas.

<br>

## 👥 Players

### 🍄 Mario

![Mario](./docs/mario.gif)

- Velocidade: 4
- Manobrabilidade: 3
- Poder: 3

### 👑 Peach

![Peach](./docs/peach.gif)

- Velocidade: 3
- Manobrabilidade: 4
- Poder: 2

### 🦖 Yoshi

![Yoshi](./docs/yoshi.gif)

- Velocidade: 2
- Manobrabilidade: 4
- Poder: 3

### 🐢 Bowser

![Bowser](./docs/bowser.gif) 

- Velocidade: 5
- Manobrabilidade: 2
- Poder: 5

### 🟢 Luigi

![Luigi](./docs/luigi.gif) 

- Velocidade: 3
- Manobrabilidade: 4
- Poder: 4

### 🦍 Donkey Kong

![Donkey Kong](./docs/dk.gif) 

- Velocidade: 2
- Manobrabilidade: 2
- Poder: 5

<br>

## 🕹️ Regras & Mecânicas

### 🎮 Jogadores

-   O sistema deve receber dois personagens para disputar a corrida (um
    objeto para cada jogador).

### 🛣️ Pistas

-   A corrida ocorre em uma pista aleatória com 5 rodadas.
-   A cada rodada, é sorteado um tipo de bloco da pista:
    -   RETA
    -   CURVA
    -   CONFRONTO

#### 📌 Regras por tipo de bloco

-   RETA
    -   Jogador rola um dado de 6 lados\
    -   Soma o valor ao atributo Velocidade\
    -   Quem tiver maior resultado ganha 1 ponto
-   CURVA
    -   Jogador rola um dado de 6 lados\
    -   Soma ao atributo Manobrabilidade\
    -   Quem tiver maior resultado ganha 1 ponto
-   CONFRONTO
    -   Jogador rola um dado de 6 lados\
    -   Soma ao atributo Poder\
    -   Quem perder perde 1 ponto

Nenhum jogador pode ter pontuação negativa.

<br>

## 🏆 Condição de Vitória

Ao final das 5 rodadas, vence o jogador que acumular mais pontos.
