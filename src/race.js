const { displayRoundResult, displayMatchResult } = require('./utils');

// Tipos de blocos/pistas para as corridas
const RACE_BLOCKS = {
    STRAIGHT: 'STRAIGHT',
    CURVE: 'CURVE',
    CONFRONTATION: 'CONFRONTATION',
};

// Atributos levados em consideração para cada bloco/pista da corrida
const BLOCK_ATTRIBUTES = {
    [RACE_BLOCKS.STRAIGHT]: {
        property: 'VELOCITY',
        label: 'Velocidade',
    },
    [RACE_BLOCKS.CURVE]: {
        property: 'MANEUVERABILITY',
        label: 'Manobrabilidade',
    },
    [RACE_BLOCKS.CONFRONTATION]: {
        property: 'POWER',
        label: 'Confronto',
    },
};

// Retorna um valor aleatório entre 1 e 6
const rollDice = () => Math.floor(Math.random() * 6) + 1;

// Sorteia um bloco da corrida
const drawRaceBlock = () => {
    const randomValue = Math.random();

    if (randomValue <= 0.33) {
        return RACE_BLOCKS.STRAIGHT;
    }

    if (randomValue <= 0.66) {
        return RACE_BLOCKS.CURVE;
    }

    return RACE_BLOCKS.CONFRONTATION;
};

// Executa toda a corrida
const runRace = (character1, character2) => {
    console.log(
        `Corrida entre ${character1.NAME} e ${character2.NAME} começando...`,
    );
    console.log('--------------------------------------------------');

    for (let round = 1; round <= 5; round++) {
        console.log(`RODADA ${round}`);

        const raceBlock = drawRaceBlock();

        console.log(`Bloco: ${raceBlock}`);

        const character1DiceRoll = rollDice();
        const character2DiceRoll = rollDice();

        let character1Score = 0;
        let character2Score = 0;

        if (raceBlock === RACE_BLOCKS.CONFRONTATION) {
            console.log(
                `Jogadores em confronto 🥊 ${character1.NAME} X ${character2.NAME}`,
            );
        }

        const { property, label } = BLOCK_ATTRIBUTES[raceBlock];

        character1Score = character1DiceRoll + character1[property];

        character2Score = character2DiceRoll + character2[property];

        displayRoundResult(
            character1,
            character1DiceRoll,
            label,
            character1[property],
        );

        displayRoundResult(
            character2,
            character2DiceRoll,
            label,
            character2[property],
        );

        if (character1Score > character2Score) {
            if (raceBlock === RACE_BLOCKS.CONFRONTATION) {
                if (character2.POINTS > 0) {
                    character2.POINTS--;
                    console.log(
                        `${character2.NAME} perdeu o confronto contra ${character1.NAME}! -1 Ponto 🐢`,
                    );
                }
            } else {
                character1.POINTS++;
                console.log(`${character1.NAME} venceu a rodada! +1 Ponto 🎊`);
            }
        } else if (character2Score > character1Score) {
            if (raceBlock === RACE_BLOCKS.CONFRONTATION) {
                if (character1.POINTS > 0) {
                    character1.POINTS--;
                    console.log(
                        `${character1.NAME} perdeu o confronto contra ${character2.NAME}! -1 Ponto 🐢`,
                    );
                }
            } else {
                character2.POINTS++;
                console.log(`${character2.NAME} venceu a rodada! +1 Ponto 🎊`);
            }
        } else {
            console.log('Terminou em empate! Sem pontos ganhos.');
        }

        console.log('--------------------------------------------------');
    }

    displayMatchResult(character1, character2);
};

module.exports = {
    runRace,
};
