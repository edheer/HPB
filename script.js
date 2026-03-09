// 1. Instellingen & Thema
const eliseTheme = ['#82947d', '#c5a059', '#ffffff', '#e8f0e6', '#f4e3d7'];
const compliments = [
    "Je bent de meest loyale vriendin ooit. ❤",
    "Jouw lach verlicht de hele kamer. 🙂",
    "Je bent sterker dan je zelf doorhebt. 🦾",
    "Je hebt de beste smaak in muziek en films. 🎶",
    "Dankjewel dat je er altijd voor me bent. ✧",
    "Je bent een prachtig mens, van binnen en buiten. ✨"
];

// 2. Overal klikken is feest!
document.addEventListener('mousedown', (e) => {
    confetti({
        particleCount: 15,
        startVelocity: 20,
        spread: 360,
        origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
        colors: eliseTheme,
        gravity: 0.5,
        scalar: 0.7,
        shapes: ['circle']
    });
});

// 3. Navigatie Functie
function nextStep(step) {
    const currentStep = document.querySelector('section.active');
    const targetId = typeof step === 'number' ? `step-${step}` : `step-${step}`;
    const nextSection = document.getElementById(targetId);

    confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.8 },
        colors: eliseTheme
    });

    if (currentStep) {
        currentStep.style.opacity = '0';
        currentStep.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            currentStep.classList.remove('active');
            currentStep.style.display = 'none';
            nextSection.style.display = 'flex';
            setTimeout(() => {
                nextSection.classList.add('active');
            }, 50);
        }, 600);
    }
}

// 4. Complimentjes
function newCompliment() {
    const textEl = document.getElementById('compliment-text');
    textEl.style.opacity = 0;
    
    confetti({
        particleCount: 25,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#c5a059', '#ffffff']
    });
    confetti({
        particleCount: 25,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#c5a059', '#ffffff']
    });

    setTimeout(() => {
        let randomCompliment;
        do {
            randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];
        } while (randomCompliment === textEl.innerText);
        
        textEl.innerText = randomCompliment;
        textEl.style.opacity = 1;
    }, 400);
}

// 5. TAART LOGICA (Gerepareerd!)
let blownOutCount = 0;
function blowOut(candle) {
    const flame = candle.querySelector('.flame');
    
    // Alleen actie als het vlammetje nog brandt
    if (flame && flame.style.display !== 'none') {
        flame.style.display = 'none'; // Doof het vlammetje
        candle.style.opacity = "0.4"; // Maak kaarsje lichter
        blownOutCount++;

        // Klein pufje rook/confetti per kaarsje
        confetti({
            particleCount: 15,
            velocity: 10,
            spread: 30,
            origin: { y: 0.5 },
            colors: ['#ffffff', '#c5a059']
        });

        // Als alle 3 de kaarsjes uit zijn
        if (blownOutCount === 3) {
            setTimeout(() => {
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: eliseTheme
                });
                // Toon de knop voor het cadeau
                const unlockBtn = document.getElementById('gift-unlock');
                unlockBtn.classList.remove('hidden');
                unlockBtn.style.animation = 'shake 0.5s ease infinite';
            }, 500);
        }
    }
}

// 6. BALLON CHASE LOGICA
const balloon = document.getElementById('elise-balloon');
if (balloon) {
    document.addEventListener('mousemove', (e) => {
        const rect = balloon.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);

        if (distance < 150) {
            const newX = Math.random() * 80 + 10;
            const newY = Math.random() * 80 + 10;
            balloon.style.left = `${newX}%`;
            balloon.style.top = `${newY}%`;
            balloon.style.transform = `rotate(${(Math.random() - 0.5) * 40}deg)`;
        }
    });
}

function popBalloon() {
    const b = document.getElementById('elise-balloon');
    const rect = b.getBoundingClientRect();
    confetti({
        particleCount: 100,
        origin: { x: (rect.left + rect.width/2)/window.innerWidth, y: (rect.top + rect.height/2)/window.innerHeight },
        colors: ['#82947d', '#ffffff', '#e74c3c']
    });
    b.style.display = 'none';
    document.getElementById('compliment-text').innerHTML = "<strong style='color: var(--gold)'>GEVANGEN!</strong><br>Je bent niet alleen lief, maar ook super snel! Je bent mijn favoriete persoon. ❤";
}

// 7. CADEAU FINALE
const giftIcon = document.getElementById('gift-icon');
if (giftIcon) {
    giftIcon.addEventListener('click', function() {
        this.style.transform = 'translateY(-100px) rotate(15deg) scale(0)';
        this.style.opacity = '0';
        
        setTimeout(() => {
            this.parentElement.style.display = 'none';
            const finalContent = document.getElementById('final-content');
            finalContent.classList.remove('hidden');
            
            var duration = 5 * 1000;
            var animationEnd = Date.now() + duration;
            var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

            function randomInRange(min, max) { return Math.random() * (max - min) + min; }

            var interval = setInterval(function() {
              var timeLeft = animationEnd - Date.now();
              if (timeLeft <= 0) return clearInterval(interval);
              var particleCount = 50 * (timeLeft / duration);
              confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
              confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
            }, 250);
        }, 600);
    });
}

// 8. ACHTERGROND HARTJES
function createHeart() {
    const heart = document.createElement('div');
    const types = ['❤', '💗', '✨'];
    heart.innerHTML = types[Math.floor(Math.random() * types.length)];
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '-20px';
    heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
    heart.style.color = 'rgba(130, 148, 125, 0.3)';
    heart.style.zIndex = '-1';
    heart.style.transition = 'transform 6s linear, opacity 6s';
    document.body.appendChild(heart);
    setTimeout(() => {
        heart.style.transform = `translateY(110vh) rotate(${Math.random() * 360}deg)`;
        heart.style.opacity = '0';
    }, 100);
    setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 2000);