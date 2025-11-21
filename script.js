// --- VARIABLES ---
let poppedCount = 0;
const bgMusic = document.getElementById('bg-music');

// --- ANIMATED BG ---
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    document.getElementById('heart-bg').appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}
setInterval(createHeart, 300);

// --- SCENE 1: COUNTDOWN ---
window.onload = () => {
    let count = 3;
    const el = document.getElementById('countdown-number');
    const timer = setInterval(() => {
        count--;
        el.style.opacity = 0;
        setTimeout(() => {
            el.innerText = count;
            el.style.opacity = 1;
        }, 200);
        
        if (count < 0) {
            clearInterval(timer);
            switchScene('scene-1', 'scene-2');
        }
    }, 1000);
};

function switchScene(from, to) {
    document.getElementById(from).classList.add('hidden');
    const toElem = document.getElementById(to);
    toElem.classList.remove('hidden');
    toElem.classList.add('fade-in');
}

// --- SCENE 2 ---
function startExperience() {
    bgMusic.volume = 0.5;
    bgMusic.play().catch(e => console.log("Audio blocked: User interaction required first."));
    switchScene('scene-2', 'scene-cake');
}

// --- SCENE 3-5: CAKE ---
function decorateCake() {
    document.getElementById('banners').style.opacity = 1;
    document.getElementById('btn-decorate').classList.add('hidden');
    document.getElementById('btn-light').classList.remove('hidden');
}

function lightCandle() {
    document.getElementById('flame').style.opacity = 1;
    document.getElementById('bday-text-left').style.opacity = 1;
    document.getElementById('bday-text-right').style.opacity = 1;
    document.getElementById('btn-light').classList.add('hidden');
    document.getElementById('btn-balloons').classList.remove('hidden');
    spawnConfetti();
}

function goToBalloons() {
    switchScene('scene-cake', 'scene-balloons');
}

// --- SCENE 6: BALLOONS ---
function popBalloon(el, index) {
    if (el.classList.contains('popped')) return;
    
    el.classList.add('popped');
    document.getElementById(`word-${index}`).classList.add('visible');
    
    poppedCount++;
    spawnConfetti(15); 

    if (poppedCount === 4) {
        setTimeout(() => {
            document.getElementById('btn-cards').classList.remove('hidden');
        }, 500);
    }
}

function goToCards() {
    switchScene('scene-balloons', 'scene-cards');
}

// --- SCENE 7: CARDS ---
function cycleCards() {
    const stack = document.querySelector('.card-stack');
    const cards = document.querySelectorAll('.photo-card');
    const topCard = cards[0];
    stack.appendChild(topCard);
    
    cards.forEach((card, i) => {
        card.style.zIndex = cards.length - i;
        card.style.transform = `rotate(${Math.random() * 10 - 5}deg)`;
    });
}

function goToLetter() {
    switchScene('scene-cards', 'scene-letter');
}

function goToGift() {
    switchScene('scene-letter', 'scene-gift');
}

// --- SCENE 9: GIFT ---
function openGift() {
    const box = document.getElementById('gift-box');
    if (box.classList.contains('opened')) return;

    box.classList.add('shake-anim');
    
    setTimeout(() => {
        box.classList.remove('shake-anim');
        box.classList.add('hidden');
        document.getElementById('gift-title').classList.add('hidden');
        document.getElementById('gift-sub').classList.add('hidden');
        document.getElementById('final-reveal').classList.remove('hidden');
        spawnConfetti(50);
    }, 1000);
}

// --- CONFETTI UTILITY ---
function spawnConfetti(amount = 30) {
    for (let i = 0; i < amount; i++) {
        const conf = document.createElement('div');
        conf.classList.add('confetti');
        conf.style.left = Math.random() * 100 + '%';
        conf.style.backgroundColor = ['#ff6b81', '#f1c40f', '#2ecc71', '#74b9ff'][Math.floor(Math.random() * 4)];
        conf.style.animation = `fall ${Math.random() * 2 + 1}s linear forwards`;
        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), 3000);
    }
}

const style = document.createElement('style');
style.innerHTML = `
    @keyframes fall {
        to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
`;
document.head.appendChild(style);