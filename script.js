const bgMusic = document.getElementById('bg-music');
const heartbeat = document.getElementById('heartbeat');
const startBtn = document.getElementById('start-btn');
const hugTrigger = document.getElementById('hug-trigger');
const hugMsg = document.getElementById('hug-message');
const instruction = document.getElementById('instruction-text');

// 1. Create Rain Drops
function createRain() {
    const rainContainer = document.getElementById('rain');
    for (let i = 0; i < 40; i++) {
        const drop = document.createElement('div');
        drop.style.cssText = `
            position: absolute;
            width: 1px;
            height: ${Math.random() * 50 + 20}px;
            background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.15));
            top: -60px;
            left: ${Math.random() * 100}%;
            animation: fall ${Math.random() * 2 + 1}s linear infinite;
        `;
        rainContainer.appendChild(drop);
    }
    // Add animation keyframes dynamically
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `@keyframes fall { to { transform: translateY(110vh); } }`;
    document.head.appendChild(styleSheet);
}

// 2. Scene Switcher
function showScene(id) {
    document.querySelectorAll('.scene').forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });
    const next = document.getElementById(id);
    next.style.display = 'block';
    // Small delay to allow fade-in transition
    setTimeout(() => next.classList.add('active'), 50);
}

// 3. Start Experience
startBtn.addEventListener('click', () => {
    // Attempt to play music
    bgMusic.volume = 0;
    bgMusic.play().catch(e => console.log("Audio play failed (interaction needed)", e));
    
    // Fade volume in slowly
    let vol = 0;
    const fade = setInterval(() => {
        if (vol < 0.5) {
            vol += 0.05;
            bgMusic.volume = vol;
        } else {
            clearInterval(fade);
        }
    }, 200);

    showScene('scene-closeness');
    
    // Auto-advance to hug scene after 4 seconds
    setTimeout(() => showScene('scene-hug'), 4000);
});

// 4. Hug Interaction Logic
let hugInterval;
const hugLines = ["I’ve got you...", "You’re safe here.", "I’m not letting go."];
let isHolding = false;

function startHug() {
    if(isHolding) return;
    isHolding = true;

    document.body.classList.add('holding');
    heartbeat.play();
    heartbeat.currentTime = 0;
    heartbeat.volume = 0.3;
    
    instruction.classList.add('hidden');
    hugMsg.classList.remove('hidden');
    
    let step = 0;
    hugMsg.innerText = hugLines[0];
    
    // Cycle through messages while holding
    hugInterval = setInterval(() => {
        step++;
        if (step < hugLines.length) {
            hugMsg.innerText = hugLines[step];
        }
    }, 2000);
}

function endHug() {
    if(!isHolding) return;
    isHolding = false;

    document.body.classList.remove('holding');
    heartbeat.pause();
    clearInterval(hugInterval);
    
    hugMsg.innerText = "That’s my hug.";
    
    // Transition to the final photo scene after a moment
    setTimeout(() => {
        showScene('scene-final');
    }, 1500);
}

// 5. Attach Event Listeners (Mouse & Touch)
hugTrigger.addEventListener('mousedown', startHug);
hugTrigger.addEventListener('mouseup', endHug);
hugTrigger.addEventListener('mouseleave', endHug); // If dragging out

hugTrigger.addEventListener('touchstart', (e) => { 
    e.preventDefault(); // Prevents scrolling while holding
    startHug(); 
});
hugTrigger.addEventListener('touchend', endHug);

// Mute Toggle
document.getElementById('mute-btn').addEventListener('click', (e) => {
    bgMusic.muted = !bgMusic.muted;
    e.target.innerText = bgMusic.muted ? "🔇" : "🔊";
});

// Replay
document.getElementById('replay-btn').addEventListener('click', () => location.reload());

// Initialize
createRain();