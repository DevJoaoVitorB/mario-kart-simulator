// Exibe o resultado da rodada para um jogador
const displayRoundResult = (character, dice, attributeName, attributeValue) => {
    const total = dice + attributeValue;

    console.log(`${character.NAME} rolou o dado de ${attributeName} 🎲...`);
    console.log(`[${dice}]🎲 + [${attributeValue}]🏷️ = ${total}`);
};

// Retorna "ponto" ou "pontos"
const formatPoints = (points) => `${points} ponto${points === 1 ? '' : 's'}`;

// Exibe o resultado final da partida
const displayMatchResult = (character1, character2) => {
    console.log('PONTUAÇÃO FINAL');

    console.log(`${character1.NAME} - ${formatPoints(character1.POINTS)}`);

    console.log(`${character2.NAME} - ${formatPoints(character2.POINTS)}`);

    if (character1.POINTS > character2.POINTS) {
        console.log(`🏆 ${character1.NAME} é o vencedor!`);
        return;
    }

    if (character2.POINTS > character1.POINTS) {
        console.log(`🏆 ${character2.NAME} é o vencedor!`);
        return;
    }

    console.log('🤝 EMPATE!');
};

module.exports = {
    displayRoundResult,
    displayMatchResult,
};
