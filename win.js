const finalScore = localStorage.getItem('playerScore') || 0;
document.getElementById('finalScore').textContent = finalScore;

function createConfetti() {
    const colors = ['#f00', '#0f0', '#00f', '#ff0', '#f0f', '#0ff'];
    const fireworks = document.getElementById('fireworks');
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = (Math.random() * 2) + 's';
        fireworks.appendChild(confetti);
    }
}


function createFireworks() {
    const fireworks = document.getElementById('fireworks');
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    
    setInterval(() => {
        const firework = document.createElement('div');
        firework.style.position = 'absolute';
        firework.style.left = Math.random() * 100 + 'vw';
        firework.style.top = Math.random() * 100 + 'vh';
        firework.style.width = '4px';
        firework.style.height = '4px';
        firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        firework.style.borderRadius = '50%';
        firework.style.boxShadow = `0 0 20px ${colors[Math.floor(Math.random() * colors.length)]}`;
        firework.style.animation = 'explode 1s forwards';
        
        fireworks.appendChild(firework);
        
        setTimeout(() => {
            firework.remove();
        }, 1000);
    }, 300);
}

function playAgain() {
    localStorage.setItem('playerScore', '0');
    window.location.href = 'index.html';
}

function shareScore() {
    const score = localStorage.getItem('playerScore') || 0;
    if (navigator.share) {
        navigator.share({
            title: 'Memory Game Score',
            text: `I scored ${score} points in the Memory Game! Can you beat me?`,
            url: window.location.href
        });
    } else {
        alert(`Share your score: ${score} points! Copy this message and share with your friends.`);
    }
}


window.addEventListener('load', function() {
    createConfetti();
    createFireworks();
});
