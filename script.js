let isPlaying = false;
let isOpen = false;
let envelope, musicBtn, musicIcon, music;

// Initialize DOM elements
document.addEventListener('DOMContentLoaded', function() {
    envelope = document.getElementById('envelope');
    musicBtn = document.getElementById('musicBtn');
    musicIcon = document.getElementById('musicIcon');
    music = document.getElementById('music');
    
    // Attach event listeners
    envelope.addEventListener('click', toggleEnvelope);
    envelope.addEventListener('touchstart', function(e) {
        e.preventDefault();
        toggleEnvelope();
    }, {passive: false});
});

    function toggleMusic() {
        if (isPlaying) {
            music.pause();
            musicBtn.classList.remove('playing');
            musicIcon.innerHTML = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>';
            isPlaying = false;
        } else {
            if (music.src) {
                music.play();
                musicBtn.classList.add('playing');
                musicIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
                isPlaying = true;
            }
        }
    }

    // Paper sound effect
    function playPaperSound() {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    }

    function toggleEnvelope() {
        if (!isOpen) {
            openEnvelope();
        }
    }

    function openEnvelope() {
        isOpen = true;
        envelope.classList.add('open');
        playPaperSound();
        spawnConfetti();
        
        // Auto-play music when opening letter
        if (!isPlaying) {
            music.play().catch(err => console.log('Autoplay prevented:', err));
            musicBtn.classList.add('playing');
            musicIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
            isPlaying = true;
        }
        
        document.querySelector('.instruction').style.opacity = '0';
    }

    function closeEnvelope(e) {
        e.stopPropagation();
        isOpen = false;
        envelope.classList.remove('open');
        playPaperSound();
    }

    // Particle System (optimized)
    function spawnConfetti() {
        const colors = ['#e74c3c', '#c0392b', '#f1c40f', '#ffffff'];
        const symbols = ['♥', '✨', '•'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const el = document.createElement('div');
                el.classList.add('heart');
                el.innerText = symbols[Math.floor(Math.random() * symbols.length)];
                el.style.left = Math.random() * 100 + 'vw';
                el.style.bottom = '0';
                el.style.fontSize = (Math.random() * 20 + 10) + 'px';
                el.style.color = colors[Math.floor(Math.random() * colors.length)];
                el.style.animationDuration = (Math.random() * 3 + 2) + 's';
                el.style.willChange = 'transform';
                
                document.body.appendChild(el);
                
                setTimeout(() => {
                    el.remove();
                }, 5000);
            }, i * 30);
        }
    }

    // Prevent double-tap zoom on mobile
    document.addEventListener('touchend', function(e) {
        e.preventDefault();
    }, {passive: false});