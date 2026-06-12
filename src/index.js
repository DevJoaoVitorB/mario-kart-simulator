const { PLAYERS } = require('./players');
const { runRace } = require('./race');

// Definindo os players
const player1 = PLAYERS[process.env.PLAYER1];
const player2 = PLAYERS[process.env.PLAYER2];

// Função principal para dar inicio e finalizar o jogo
(async () => {
    runRace(player1, player2);
})();
