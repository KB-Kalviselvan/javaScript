const game = {
team1: 'Bayern Munich',
team2: 'Borrussia Dortmund',
players: [
[
'Neuer','Pavard','Martinez','Alaba','Davies','Kimmich',
'Goretzka','Coman','Muller','Gnarby','Lewandowski',
],
[
'Burki','Schulz','Hummels','Akanji','Hakimi',
'Weigl','Witsel','Hazard','Brandt','Sancho','Gotze',
],
],
score: '4:0',
scored: ['Lewandowski', 'Gnarby', 'Lewandowski',
'Hummels'],
date: 'Nov 9th, 2037',
odds: {
team1: 1.33,
x: 3.25,
team2: 6.5,
},
};

//1.players-a rendu team-kum pirikirom (Destructuring)

const [players1, players2] = game.players;

//2. bayern munich (team 1) - keeper vs others (rest pattern)
const [gk, ...fieldplayers] = players1;

//3.ellarum sethu oru periya array (sperad operator)
const allplayers = [...players1, ...players2];

//4.substitutes-a add panni final team list 

const players1Final = [...players1, 'thiago', 'coutinho', 'peristic'];

//5.odds values-a variable-la eduthukurom

const {odds: {team1, x: draw, team2 } } = game;

//6.function to print goals and total count 

const printgoles = function (...players) {
    console.log('---goal Scorers---');
    for (let i = 0; i < players.length; i++) {
        console.log(players[i]);
    }
    console.log(`${players.length} gole were scored!`);
};

printgoles('Davies', 'Muller','Lewandowski', 'Kimmich');
printgoles(...game.scored);

//7logical operator use panni winner prediction (no if/ else)
    team1 < team2 && console.log('Team 1 is more likely to win!');
    team2 < team1 && console.log('Team 2 is more likely to win!');
