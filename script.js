let eggs = [0, 0, 0]; // 0 = empty, 1 = prize
let playerChoice = null;
let revealedEgg = null;
let gameState = 'choose'; // choose, reveal, switch, result

// Stats
let stats = {
    switchedWon: 0,
    switchedLost: 0,
    stayedWon: 0,
    stayedLost: 0
};

function shufflePrize() {
    eggs = [0, 0, 0];
    const prizeIndex = Math.floor(Math.random() * 3);
    eggs[prizeIndex] = 1;
}

function chooseEgg(index) {
    if (gameState !== 'choose') return;
    playerChoice = index;
    document.querySelectorAll('.egg').forEach((egg, i) => {
        egg.classList.toggle('selected', i === index);
    });
    revealEmptyEgg();
}

function revealEmptyEgg() {
    // Reveal an empty egg that is not the player's choice
    let options = [0, 1, 2].filter(i => i !== playerChoice && eggs[i] === 0);
    revealedEgg = options[Math.floor(Math.random() * options.length)];
    document.getElementById('egg' + revealedEgg).classList.add('revealed');
    document.getElementById('message').textContent = `One empty egg is revealed. Do you want to switch your choice?`;
    document.getElementById('switch-buttons').style.display = 'block';
    gameState = 'switch';
}

function makeDecision(switchChoice) {
    document.getElementById('switch-buttons').style.display = 'none';
    let finalChoice = playerChoice;
    if (switchChoice) {
        // Switch to the other unrevealed egg
        finalChoice = [0, 1, 2].find(i => i !== playerChoice && i !== revealedEgg);
    }
    revealResult(finalChoice, switchChoice);
}

function showSparkles() {
    const container = document.getElementById('sparkle-container');
    for (let i = 0; i < 40; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight / 2) + 100;
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.background = `radial-gradient(circle, #fffbe6 0%, #ffe066 60%, #bfa14a 100%)`;
        container.appendChild(sparkle);
        setTimeout(() => container.removeChild(sparkle), 1000);
    }
}

function revealResult(finalChoice, switched) {
    // Reveal all eggs
    document.querySelectorAll('.egg').forEach((egg, i) => {
        egg.classList.add('revealed');
        if (eggs[i] === 1) egg.textContent = '💰';
        else egg.textContent = '❌';
    });
    let win = eggs[finalChoice] === 1;
    let msg = win ? 'You won the prize!' : 'No prize this time.';
    document.getElementById('result').textContent = msg;
    if (win) showSparkles();
    // Update stats
    if (switched && win) stats.switchedWon++;
    else if (switched && !win) stats.switchedLost++;
    else if (!switched && win) stats.stayedWon++;
    else stats.stayedLost++;
    updateStats();
    gameState = 'result';
}

function updateStats() {
    document.getElementById('switched-won').textContent = stats.switchedWon;
    document.getElementById('switched-lost').textContent = stats.switchedLost;
    document.getElementById('stayed-won').textContent = stats.stayedWon;
    document.getElementById('stayed-lost').textContent = stats.stayedLost;
}

function resetGame() {
    shufflePrize();
    playerChoice = null;
    revealedEgg = null;
    gameState = 'choose';
    document.querySelectorAll('.egg').forEach(egg => {
        egg.className = 'egg';
        egg.textContent = '';
    });
    document.getElementById('message').textContent = 'Choose one of the golden eggs!';
    document.getElementById('result').textContent = '';
    document.getElementById('switch-buttons').style.display = 'none';
}

// Initialize game
window.onload = function() {
    updateStats();
    resetGame();
};
