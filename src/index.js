// Personagens para escolha durante a corrida!
const MARIO = {
    NAME: 'Mario',
    VELOCITY: 4,
    MANEUVERABILITY: 3,
    POWER: 3,
    POINTS: 0,
};

const PEACH = {
    NAME: 'Peach',
    VELOCITY: 3,
    MANEUVERABILITY: 4,
    POWER: 2,
    POINTS: 0,
};

const YOSHI = {
    NAME: 'Yoshi',
    VELOCITY: 2,
    MANEUVERABILITY: 4,
    POWER: 3,
    POINTS: 0,
};

const BOWSER = {
    NAME: 'Bowser',
    VELOCITY: 5,
    MANEUVERABILITY: 2,
    POWER: 5,
    POINTS: 0,
};

const LUIGI = {
    NAME: 'Luigi',
    VELOCITY: 3,
    MANEUVERABILITY: 4,
    POWER: 4,
    POINTS: 0,
};

const DONKEYKONG = {
    NAME: 'Donkey Kong',
    VELOCITY: 2,
    MANEUVERABILITY: 2,
    POWER: 5,
    POINTS: 0,
};

// Definindo os players
const player1 = MARIO;
const player2 = BOWSER;

// Função para rolar os dados da partida
const rollDice = async () => {
    return Math.floor(Math.random() * 6) + 1;
};

// Função para pegar o bloco da corrida sorteado
const getRaceBlock = async () => {
    const value = Math.random();

    if (value <= 0.33) {
        return 'STRAIGHT';
    } else if (value <= 0.66) {
        return 'CURVE';
    } else {
        return 'CONFRONTATION';
    }
};

// Função para exibir a pontuação por jogador da rodada
const logRoundResult = async (
    character,
    dice,
    attributeName,
    attributeValue,
) => {
    console.log(`${character.NAME} rolou o dado de ${attributeName} 🎲...`);
    console.log(
        `[${dice}]🎲 + [${attributeValue}]🏷️ = ${dice + attributeValue}`,
    );
};

// Declará o vencedor da partida
const winner = async (character1, character2) => {
    console.log('PONTUAÇÃO FINAL');
    console.log(
        `${character1.NAME} - ${character1.POINTS} ponto${character1.POINTS === 0 || character1.POINTS > 1 ? 's' : ''}`,
    );
    console.log(
        `${character2.NAME} - ${character2.POINTS} ponto${character2.POINTS === 0 || character2.POINTS > 1 ? 's' : ''}`,
    );

    if (character1.POINTS > character2.POINTS) {
        console.log(`🏆 ${character1.NAME} é o vencedor!`);
    } else if (character2.POINTS > character1.POINTS) {
        console.log(`🏆 ${character2.NAME} é o vencedor!`);
    } else {
        console.log(`EMPATE!`);
    }
};

// Função onde rodará todas as rodadas da partida
const playRaceEngine = async (character1, character2) => {
    console.log(
        `Corrida entre ${character1.NAME} e ${character2.NAME} começando...`,
    );
    console.log('--------------------------------------------------');

    // Loop das 5 rodadas da partida
    for (let round = 1; round <= 5; round++) {
        console.log(`RODADA ${round}`);

        // Pegar o bloco da pista sorteado
        let block = await getRaceBlock();
        console.log(`Bloco: ${block}`);

        // Dados rolados
        const diceCharacter1 = await rollDice();
        const diceCharacter2 = await rollDice();

        // Total de pontos da rodada
        let roundTotalPoints1 = 0;
        let roundTotalPoints2 = 0;

        // Calcular o ganhador da rodada
        switch (block) {
            case 'STRAIGHT':
                roundTotalPoints1 = diceCharacter1 + character1.VELOCITY;
                roundTotalPoints2 = diceCharacter2 + character2.VELOCITY;

                await logRoundResult(
                    character1,
                    diceCharacter1,
                    'Velocidade',
                    character1.VELOCITY,
                );
                await logRoundResult(
                    character2,
                    diceCharacter2,
                    'Velocidade',
                    character2.VELOCITY,
                );
                break;

            case 'CURVE':
                roundTotalPoints1 = diceCharacter1 + character1.MANEUVERABILITY;
                roundTotalPoints2 = diceCharacter2 + character2.MANEUVERABILITY;

                await logRoundResult(
                    character1,
                    diceCharacter1,
                    'Manobrabilidade',
                    character1.MANEUVERABILITY,
                );
                await logRoundResult(
                    character2,
                    diceCharacter2,
                    'Manobrabilidade',
                    character2.MANEUVERABILITY,
                );
                break;

            case 'CONFRONTATION':
                console.log(
                    `Jogadores em confronto🥊 ${character1.NAME} X ${character2.NAME}`,
                );

                roundTotalPoints1 = diceCharacter1 + character1.POWER;
                roundTotalPoints2 = diceCharacter2 + character2.POWER;

                await logRoundResult(
                    character1,
                    diceCharacter1,
                    'Confronto',
                    character1.POWER,
                );
                await logRoundResult(
                    character2,
                    diceCharacter2,
                    'Confronto',
                    character2.POWER,
                );
                break;

            default:
                // DEBUG
                console.log(`Bloco de Corrida Inválido ${block}`);
        }

        // Exibir Vencedor da Rodada
        if (roundTotalPoints1 > roundTotalPoints2) {
            if (block !== 'CONFRONTATION') {
                character1.POINTS++;
                console.log(`${character1.NAME} venceu a rodada! +1 Ponto🎊`);
            } else if (character2.POINTS > 0) {
                character2.POINTS--;
                console.log(
                    `${character2.NAME} perdeu o confronto contra ${character1.NAME}! -1 Ponto🐢`,
                );
            }
        } else if (roundTotalPoints2 > roundTotalPoints1) {
            if (block !== 'CONFRONTATION') {
                character2.POINTS++;
                console.log(`${character2.NAME} venceu a rodada! +1 Ponto🎊`);
            } else if (character1.POINTS > 0) {
                character1.POINTS--;
                console.log(
                    `${character1.NAME} perdeu o confronto contra ${character2.NAME}! -1 Ponto🐢`,
                );
            }
        } else {
            console.log(`Terminou em Empate! Sem Pontos Ganhos`);
        }

        console.log('--------------------------------------------------');
    }
};

// Função principal para dar inicio e finalizar o jogo
(main = async () => {
    await playRaceEngine(player1, player2);
    await winner(player1, player2);
})();
