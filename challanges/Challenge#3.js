const gameEvents = new Map ([
[17,'⚽ GOAL'],
[36, '🔁 Substitution'],
[47, '⚽ GOAL'],
[61, '🔁 Substitution'],
[64, '🔶 Yellow card'],
[69, '🔴 Red card'],
[70, '🔁 Substitution'],
[72, '🔁 Substitution'],
[76, '⚽ GOAL'],
[80, '⚽ GOAL'],
[92, '🔶 Yellow card'],
]);

const events = [...new Set(gameEvents.values())];
console.log(events);

//2. Remove Unfair Event
gameEvents.delete(64);

//3. Calculate Average Frequency
const time = 90;
console.log(`An event happened, on average, every ${time / gameEvents.size} minutes`);
 
//bonus: if you to use the actual end time (92);
const actualTime = [...gameEvents.keys()].pop();
console.log(`Based on the full match, an event happend every ${actualTime / gameEvents.size}minutes`);


//4. Loop and Log with Halves
for (const [min, event] of gameEvents) {
    const half = min <= 45 ? 'FRIST HALF' : 'SECOND HALF';
    console.log(`[${half}] ${min}: ${event}`);
}

