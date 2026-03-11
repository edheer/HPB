// 1. Instellingen & Thema
const eliseTheme = ['#82947d', '#c5a059', '#ffffff', '#e8f0e6', '#f4e3d7'];
const compliments = [
    "Je bent de meest loyale vriendin ooit. ❤",
    "Jouw lach verlicht de hele kamer. 🙂",
    "Je bent sterker dan je zelf doorhebt. 🦾",
    "Je hebt de beste smaak in muziek en films. 🎶",
    "Dankjewel dat je er altijd voor me bent. ✧",
    "Je bent een prachtig mens, van binnen en buiten. ✨",
    "Je hebt de beste smaak in hobby's en interesses. 🎨",
    "Je hebt een hart van goud. 💛",
];

// 2. Overal klikken is feest!
document.addEventListener('mousedown', (e) => {
    // Voorkom dat er confetti komt als we op knoppen of het cadeau klikken (dat heeft z'n eigen effecten)
    if(e.target.tagName === 'BUTTON' || e.target.closest('#gift-container')) return;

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
                
                // Als we bij de complimentjes (stap 3) aankomen, start direct het typen van het eerste compliment!
                if(step === 3 || step === '3') {
                    const textEl = document.getElementById('compliment-text');
                    typeWriter(textEl, "Je bent de meest lieve vriendin ooit. ❤");
                }
            }, 50);
        }, 600);
    }
}

// 4. COMPLIMENTJES MET TYPEWRITER LOGICA
let isTyping = false; // Dit voorkomt dat de tekst door elkaar loopt als ze heel snel klikt

function newCompliment() {
    if (isTyping) return; // Doe niks als hij nog aan het typen is

    const textEl = document.getElementById('compliment-text');
    
    // Confetti links en rechts afschieten
    confetti({ particleCount: 25, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#c5a059', '#ffffff'] });
    confetti({ particleCount: 25, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#c5a059', '#ffffff'] });

    // Kies een random compliment dat anders is dan de huidige
    let randomCompliment;
    do {
        randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];
    } while (randomCompliment === textEl.innerText);
    
    // Start het typen!
    typeWriter(textEl, randomCompliment);
}

// De magische typewriter functie
function typeWriter(element, text) {
    isTyping = true;
    element.innerHTML = ""; // Maak het vak leeg
    element.classList.add("typing"); // Voeg CSS class toe voor knipperende cursor
    let i = 0;

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 40); // 40ms per letter (leuk vlot tempo)
        } else {
            isTyping = false;
            element.classList.remove("typing"); // Haal cursor weg als hij klaar is
        }
    }
    type();
}


// 5. TAART LOGICA
let blownOutCount = 0;
function blowOut(candle) {
    const flame = candle.querySelector('.flame');
    
    if (flame && flame.style.display !== 'none') {
        flame.style.display = 'none'; 
        candle.style.opacity = "0.4"; 
        blownOutCount++;

        confetti({
            particleCount: 15,
            velocity: 10,
            spread: 30,
            origin: { y: 0.5 },
            colors: ['#ffffff', '#c5a059']
        });

        if (blownOutCount === 3) {
            setTimeout(() => {
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: eliseTheme
                });
                const unlockBtn = document.getElementById('gift-unlock');
                unlockBtn.classList.remove('hidden');
                unlockBtn.style.animation = 'shake 0.5s ease infinite';
            }, 500);
        }
    }
}

// 6. BALLON CHASE LOGICA (Blijft bewaard mocht je dit nog gebruiken)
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
    if(!b) return;
    const rect = b.getBoundingClientRect();
    confetti({
        particleCount: 100,
        origin: { x: (rect.left + rect.width/2)/window.innerWidth, y: (rect.top + rect.height/2)/window.innerHeight },
        colors: ['#82947d', '#ffffff', '#e74c3c']
    });
    b.style.display = 'none';
    const complimentText = document.getElementById('compliment-text');
    if(complimentText) {
        complimentText.innerHTML = "<strong style='color: var(--gold)'>GEVANGEN!</strong><br>Je bent niet alleen lief, maar ook super snel! Je bent mijn favoriete persoon. ❤";
    }
}

// 7. CADEAU FINALE (Opgeschoond en werkend)
const giftIcon = document.getElementById('gift-icon');
if (giftIcon) {
    giftIcon.addEventListener('click', function() {
        // Laat cadeau wegschieten
        this.style.transform = 'translateY(-100px) rotate(15deg) scale(0)';
        this.style.opacity = '0';
        
        setTimeout(() => {
            // Verberg de box en toon de inhoud
            document.getElementById('gift-container').classList.add('hidden');
            const finalContent = document.getElementById('final-content');
            finalContent.classList.remove('hidden');
            
            // Start de 5-seconden lange confetti vuurwerkshow!
            var duration = 5 * 1000;
            var animationEnd = Date.now() + duration;
            var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

            function randomInRange(min, max) { return Math.random() * (max - min) + min; }

            var interval = setInterval(function() {
              var timeLeft = animationEnd - Date.now();
              if (timeLeft <= 0) return clearInterval(interval);
              var particleCount = 50 * (timeLeft / duration);
              
              // Links en rechts vuurwerk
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
    heart.style.pointerEvents = 'none'; // Zorgt dat ze het klikken niet blokkeren
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.style.transform = `translateY(110vh) rotate(${Math.random() * 360}deg)`;
        heart.style.opacity = '0';
    }, 100);
    setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 2000);