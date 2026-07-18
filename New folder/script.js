// Typing Effect
const text = 'Every heartbeat whispers your name ✨';
const typingEl = document.getElementById('typing');
let i = 0;

function typeWriter(){
    if(i < text.length){
        typingEl.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
    }
}
typeWriter();

// Love Timer (change date)
const startDate = new Date('2025-12-24T00:00:00');

function updateTimer(){
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff / (1000*60*60)) % 24);
    const minutes = Math.floor((diff / (1000*60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = String(days).padStart(3,'0');
    document.getElementById('hours').textContent = String(hours).padStart(2,'0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');
}
setInterval(updateTimer,1000);
updateTimer();

// Floating Hearts
const heartsContainer = document.querySelector('.hearts');

function createHeart(){
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random()*5 + 5) + 's';
    heart.style.fontSize = (Math.random()*20 + 14) + 'px';
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}
setInterval(createHeart, 400);

// 100 Reasons
const reasons = [
    'Your smile',
    'Your eyes',
    'Your voice',
    'Your laugh',
    'Your kindness',
    'Your honesty',
    'Your hugs',
    'Your care',
    'Your patience',
    'Your heart'
];

const grid = document.getElementById('reasonsGrid');

for(let n=1; n<=100; n++){
    const card = document.createElement('div');
    card.className = 'reason';

    const reason = reasons[(n-1) % reasons.length];
    card.innerHTML = `<strong>${n}.</strong> I love ${reason.toLowerCase()} because it makes my world brighter.`;

    grid.appendChild(card);
}

// Modal
function showSurprise(){
    document.getElementById('surpriseModal').style.display = 'flex';
    heartExplosion();
}

function closeModal(){
    document.getElementById('surpriseModal').style.display = 'none';
}

// Music
let isPlaying = false;
const music = document.getElementById('bgMusic');

function toggleMusic(){
    if(isPlaying){
        music.pause();
        isPlaying = false;
    }else{
        music.play();
        isPlaying = true;
    }
}

// Heart Explosion
function heartExplosion(){
    for(let i=0;i<40;i++){
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'fixed';
        heart.style.left = '50%';
        heart.style.top = '50%';
        heart.style.fontSize = Math.random()*24 + 18 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '3000';

        const x = (Math.random() - 0.5) * 700;
        const y = (Math.random() - 0.5) * 700;

        document.body.appendChild(heart);

        heart.animate([
            { transform:'translate(0,0) scale(1)', opacity:1 },
            { transform:`translate(${x}px, ${y}px) scale(0)`, opacity:0 }
        ],{
            duration:1500,
            easing:'cubic-bezier(.2,.8,.2,1)'
        });

        setTimeout(()=>heart.remove(),1500);
    }
}

// Double Click Anywhere
document.addEventListener('dblclick', heartExplosion);

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click', e=>{
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({
            behavior:'smooth'
        });
    });
});

// Secret Keyboard Shortcut
document.addEventListener('keydown', e=>{
    if(e.key.toLowerCase() === 'l'){
        showSurprise();
    }
});

// Falling Rose Petals
function createPetal(){
    const petal = document.createElement('div');
    petal.innerHTML = '🌹';
    petal.style.position = 'fixed';
    petal.style.left = Math.random()*100 + 'vw';
    petal.style.top = '-50px';
    petal.style.fontSize = Math.random()*12 + 18 + 'px';
    petal.style.pointerEvents = 'none';
    petal.style.zIndex = '1';

    document.body.appendChild(petal);

    const duration = Math.random()*5 + 5;

    petal.animate([
        { transform:'translateY(0) rotate(0deg)', opacity:1 },
        { transform:`translateY(${window.innerHeight + 100}px) rotate(360deg)`, opacity:0 }
    ],{
        duration: duration * 1000,
        easing:'linear'
    });

    setTimeout(()=>petal.remove(), duration * 1000);
}
setInterval(createPetal, 1200);

// Cursor Glow
const glow = document.createElement('div');
glow.style.position = 'fixed';
glow.style.width = '20px';
glow.style.height = '20px';
glow.style.borderRadius = '50%';
glow.style.background = 'radial-gradient(circle, rgba(255,77,141,.8), transparent)';
glow.style.pointerEvents = 'none';
glow.style.zIndex = '9999';
glow.style.transform = 'translate(-50%, -50%)';
document.body.appendChild(glow);

document.addEventListener('mousemove', e=>{
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

// Close modal on outside click
window.addEventListener('click', e=>{
    const modal = document.getElementById('surpriseModal');
    if(e.target === modal){
        closeModal();
    }
});

// Welcome Animation
window.addEventListener('load', ()=>{
    document.body.style.opacity = '0';

    setTimeout(()=>{
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    },100);
});