const game =  {
    scored: ['Lewandowski','Gnarby','Lewandowski', 'Hummels'],
    odds:{
        team1:1.33,
        x:3.25,
        team2:6.5,
    },
    team1:'Bayern Munich',
    team2:'Borrussia Dortmund',
};

// Solution 1
for(const[i, player] of game.scored.entries()){
    console.log(`Goal ${i + 1}:${player}`);
};

//Average Odd Calculation 
//solution 2

let average = 0;
const allOdds = Object.values(game.odds); 

for (const odd of allOdds) {
    average += odd;
}
average /= allOdds.length;
console.log(`average odd: ${average}`);

//Formatted Odds Printing
//solution 3

for (const [team,odd]of Object.entries(game.odds)) {
    const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
    console.log(`odd of ${teamStr}: ${odd}`); 
};

//Bonus: 'scorers' Object Creation
//solution 4
const scorers = {};
for (const player of game.scored) {
    //oru player name already object iruka +1 pannu illana 1_ nu sert pannu
    scorers[player] ? scorers[player]++ : (scorers[player] = 1);
}
console.log(scorers);