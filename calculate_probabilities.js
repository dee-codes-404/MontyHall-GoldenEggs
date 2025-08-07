// This script reads the Monty Hall game stats from localStorage and calculates the probabilities of each event.
// To use: Open your browser console on the game page, run this script, or include it as a script tag after playing some games.

function calculateMontyHallProbabilities() {
    // Try to get stats from localStorage (if implemented in the game)
    let stats = null;
    try {
        stats = JSON.parse(localStorage.getItem('montyHallStats'));
    } catch (e) {}
    // If not found, try to get from the DOM (current session)
    if (!stats) {
        stats = {
            switchedWon: parseInt(document.getElementById('switched-won').textContent),
            switchedLost: parseInt(document.getElementById('switched-lost').textContent),
            stayedWon: parseInt(document.getElementById('stayed-won').textContent),
            stayedLost: parseInt(document.getElementById('stayed-lost').textContent)
        };
    }
    const totalSwitched = stats.switchedWon + stats.switchedLost;
    const totalStayed = stats.stayedWon + stats.stayedLost;
    const totalGames = totalSwitched + totalStayed;
    const probSwitchWin = totalSwitched ? stats.switchedWon / totalSwitched : 0;
    const probStayWin = totalStayed ? stats.stayedWon / totalStayed : 0;
    const probSwitch = totalGames ? totalSwitched / totalGames : 0;
    const probStay = totalGames ? totalStayed / totalGames : 0;
    return {
        totalGames,
        totalSwitched,
        totalStayed,
        probSwitchWin,
        probStayWin,
        probSwitch,
        probStay
    };
}

// Example usage: print probabilities
const results = calculateMontyHallProbabilities();
console.log('Total games:', results.totalGames);
console.log('Switched: ', results.totalSwitched, ' (Win probability:', (results.probSwitchWin*100).toFixed(2)+'%)');
console.log('Stayed: ', results.totalStayed, ' (Win probability:', (results.probStayWin*100).toFixed(2)+'%)');
console.log('Fraction of games switched:', (results.probSwitch*100).toFixed(2)+'%');
console.log('Fraction of games stayed:', (results.probStay*100).toFixed(2)+'%');
