/* ==============================================================
   1. STATE & LOCALSTORAGE PERSISTENCE
   ============================================================== */
let stars = parseInt(localStorage.getItem('keenan_stars') || '0', 10);
let trophies = parseInt(localStorage.getItem('keenan_trophies') || '0', 10);

function updateScoreUI() {
    const starEl = document.getElementById('star-count');
    const trophyEl = document.getElementById('trophy-count');
    if (starEl) starEl.textContent = stars;
    if (trophyEl) trophyEl.textContent = trophies;
}

function addStar(amount = 1) {
    stars += amount;
    localStorage.setItem('keenan_stars', stars);
    updateScoreUI();
}

function addTrophy(amount = 1) {
    trophies += amount;
    localStorage.setItem('keenan_trophies', trophies);
    updateScoreUI();
}

/* ==============================================================
   2. WEB AUDIO EFFECTS
   ============================================================== */
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playPopSound(freq = 520) {
    try {
        initAudio();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.4, audioCtx.currentTime + 0.09);
        gain.gain.setValueAtTime(0.16, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.11);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.12);
    } catch (e) {}
}

function playSuccessSound() {
    try {
        initAudio();
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((n, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(n, audioCtx.currentTime + idx * 0.09);
            gain.gain.setValueAtTime(0.18, audioCtx.currentTime + idx * 0.09);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + idx * 0.09 + 0.25);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(audioCtx.currentTime + idx * 0.09);
            osc.stop(audioCtx.currentTime + idx * 0.09 + 0.26);
        });
    } catch (e) {}
}

function playGentleTryAgainSound() {
    try {
        initAudio();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(250, audioCtx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.22);
    } catch (e) {}
}

/* ==============================================================
   3. TEXT-TO-SPEECH (English & Indonesian Bilingual)
   ============================================================== */
function speakEnglish(text, rate = 0.85, onEnd = null) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    utter.pitch = 1.08;
    if (onEnd) utter.onend = onEnd;
    window.speechSynthesis.speak(utter);
}

let hoverSpeechTimer = null;
function speakBilingualNumber(enWord, idWord, btnEl) {
    if (hoverSpeechTimer) clearTimeout(hoverSpeechTimer);
    hoverSpeechTimer = setTimeout(() => {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();

        document.querySelectorAll('.num-choice-btn').forEach(b => b.classList.remove('speaking-glow'));
        if (btnEl) btnEl.classList.add('speaking-glow');

        const utterEn = new SpeechSynthesisUtterance(enWord);
        utterEn.lang = 'en-US';
        utterEn.rate = 0.82;
        utterEn.pitch = 1.05;

        const utterId = new SpeechSynthesisUtterance(idWord);
        utterId.lang = 'id-ID';
        utterId.rate = 0.88;
        utterId.pitch = 1.05;

        utterEn.onend = () => {
            setTimeout(() => {
                window.speechSynthesis.speak(utterId);
            }, 180);
        };

        utterId.onend = () => {
            if (btnEl) btnEl.classList.remove('speaking-glow');
        };

        window.speechSynthesis.speak(utterEn);
    }, 140);
}

function greetKeenan() {
    playPopSound(600);
    speakEnglish("Hello, Keenan! Ready to race? Let's learn English and count together!", 0.88);
}

/* ==============================================================
   4. SCREEN NAVIGATION
   ============================================================== */
function showScreen(screenName) {
    const screens = ['home', 'count', 'speak', 'garage', 'win'];
    screens.forEach(s => {
        const el = document.getElementById(`screen-${s}`);
        if (el) el.classList.add('hidden');
    });
    const target = document.getElementById(`screen-${screenName}`);
    if (target) target.classList.remove('hidden');

    const homeBtn = document.getElementById('btn-home');
    if (homeBtn) {
        if (screenName === 'home') homeBtn.classList.add('hidden');
        else homeBtn.classList.remove('hidden');
    }
}

/* ==============================================================
   5. CONFETTI CELEBRATION
   ============================================================== */
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
let confettiParticles = [];
let confettiAnimId = null;

function launchConfetti(count = 80) {
    if (!confettiCanvas || !confettiCtx) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    const colors = ['#ef4444', '#facc15', '#38bdf8', '#22c55e', '#a855f7', '#fb923c'];
    for (let i = 0; i < count; i++) {
        confettiParticles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * -120,
            w: Math.random() * 10 + 6,
            h: Math.random() * 6 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 4 + 2.5,
            speedX: (Math.random() - 0.5) * 3,
            rot: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 10
        });
    }
    if (!confettiAnimId) animateConfetti();
}

function animateConfetti() {
    if (!confettiCtx || !confettiCanvas) return;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles.forEach((p, idx) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rot += p.rotSpeed;
        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate((p.rot * Math.PI) / 180);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        confettiCtx.restore();
        if (p.y > confettiCanvas.height + 20) confettiParticles.splice(idx, 1);
    });
    if (confettiParticles.length > 0) {
        confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiAnimId = null;
    }
}

/* ==============================================================
   6. MODULE 1: COUNTING GAME
   ============================================================== */
let countRound = 1;
const totalCountRounds = 5;
let currentAnswer = 0;
let currentClicked = 0;
let currentVehicleType = 'car';

function startCountGame() {
    countRound = 1;
    showScreen('count');
    nextCountRound();
}

function playCountPrompt() {
    const label = currentVehicleType === 'car' ? 'racing cars' : 'motorcycles';
    speakEnglish(`How many ${label} are there?`, 0.85);
}

function nextCountRound() {
    currentClicked = 0;
    document.getElementById('clicked-counter').textContent = '0';
    document.getElementById('count-progress').textContent = `Lap ${countRound} / ${totalCountRounds}`;

    currentVehicleType = Math.random() > 0.45 ? 'car' : 'motorcycle';
    const emoji = currentVehicleType === 'car' ? '🏎️' : '🏍️';
    const promptText = currentVehicleType === 'car'
        ? 'How many racing cars are there?'
        : 'How many motorcycles are there?';
    document.getElementById('count-prompt-text').textContent = promptText;

    currentAnswer = Math.floor(Math.random() * 7) + 2;
    if (countRound === totalCountRounds) {
        currentAnswer = Math.floor(Math.random() * 4) + 7;
    }

    const container = document.getElementById('count-items-container');
    container.innerHTML = '';
    for (let i = 0; i < currentAnswer; i++) {
        const item = document.createElement('button');
        item.className = 'pop-in btn-bounce bg-white border-4 border-sky-200 rounded-2xl w-20 h-20 md:w-24 md:h-24 flex items-center justify-center text-4xl md:text-5xl shadow-md cursor-pointer';
        item.style.animationDelay = `${i * 0.05}s`;
        item.textContent = emoji;
        item.dataset.counted = 'false';
        item.onclick = () => {
            if (item.dataset.counted === 'false') {
                item.dataset.counted = 'true';
                item.classList.add('counted-item');
                currentClicked++;
                document.getElementById('clicked-counter').textContent = currentClicked;
                playPopSound(440 + currentClicked * 45);
                if (numberWords[currentClicked]) {
                    speakEnglish(numberWords[currentClicked].en, 0.9);
                }
            }
        };
        container.appendChild(item);
    }

    const optionsSet = new Set([currentAnswer]);
    while (optionsSet.size < 3) {
        const offset = Math.floor(Math.random() * 5) - 2;
        const candidate = Math.min(10, Math.max(1, currentAnswer + offset));
        optionsSet.add(candidate);
    }
    const options = Array.from(optionsSet).sort((a, b) => a - b);

    const optionsContainer = document.getElementById('count-options');
    optionsContainer.innerHTML = '';
    options.forEach(num => {
        const btn = document.createElement('button');
        btn.className = 'num-choice-btn bg-sky-500 hover:bg-sky-400 text-white font-bold text-4xl md:text-5xl py-4 md:py-5 rounded-3xl border-b-8 border-sky-700 shadow-lg flex flex-col items-center justify-center cursor-pointer';
        btn.innerHTML = `
            <span>${num}</span>
            <span class="text-xs md:text-sm font-semibold text-sky-100 mt-1">${numberWords[num].en} • ${numberWords[num].id}</span>
        `;
        btn.onmouseenter = () => speakBilingualNumber(numberWords[num].en, numberWords[num].id, btn);
        btn.onfocus = () => speakBilingualNumber(numberWords[num].en, numberWords[num].id, btn);
        btn.onclick = () => checkCountAnswer(num, btn);
        optionsContainer.appendChild(btn);
    });

    playCountPrompt();
}

function checkCountAnswer(selected, btnEl) {
    if (selected === currentAnswer) {
        addStar(1);
        playSuccessSound();
        launchConfetti(45);
        speakEnglish(`Awesome! ${numberWords[currentAnswer].en}!`, 0.9);
        setTimeout(() => {
            if (countRound < totalCountRounds) {
                countRound++;
                nextCountRound();
            } else {
                showWinScreen('count');
            }
        }, 1100);
    } else {
        btnEl.classList.add('wiggle');
        playGentleTryAgainSound();
        speakEnglish("Oops, try again, Keenan!", 0.88);
        setTimeout(() => btnEl.classList.remove('wiggle'), 500);
    }
}

/* ==============================================================
   7. MODULE 2: SPEAKING & ROLEPLAY
   ============================================================== */
let speakIndex = 0;

function startSpeakGame() {
    speakIndex = 0;
    showScreen('speak');
    renderSpeakRound();
}

function renderSpeakRound() {
    const item = speakPrompts[speakIndex];
    document.getElementById('speak-progress').textContent = `Lap ${speakIndex + 1} / ${speakPrompts.length}`;
    document.getElementById('speak-emoji').textContent = item.emoji;
    document.getElementById('speak-question').textContent = `"${item.q}"`;
    document.getElementById('speak-question-id').textContent = item.qId;
    document.getElementById('speak-answer').textContent = `"${item.a}"`;
    playSpeakQuestion();
}

function playSpeakQuestion() {
    const item = speakPrompts[speakIndex];
    if (item) speakEnglish(item.q, 0.82);
}

function playSpeakAnswer() {
    const item = speakPrompts[speakIndex];
    if (item) speakEnglish(item.a, 0.82);
}

function confirmSpoken() {
    addStar(1);
    playSuccessSound();
    launchConfetti(40);
    speakEnglish("Good job, Keenan! High five!", 0.9);
    setTimeout(() => {
        if (speakIndex < speakPrompts.length - 1) {
            speakIndex++;
            renderSpeakRound();
        } else {
            showWinScreen('speak');
        }
    }, 1100);
}

/* ==============================================================
   8. MODULE 3: VOCABULARY SOUNDBOARD
   ============================================================== */
let activeGarageCatId = 'daily';

function openGarage() {
    showScreen('garage');
    renderGarageTabs();
    renderGarageCards(activeGarageCatId);
}

function renderGarageTabs() {
    const tabsContainer = document.getElementById('garage-tabs');
    tabsContainer.innerHTML = '';
    garageCategories.forEach(cat => {
        const isActive = cat.id === activeGarageCatId;
        const btn = document.createElement('button');
        btn.className = `btn-bounce px-4 py-2 rounded-2xl font-bold text-sm md:text-base border-b-4 shadow-sm cursor-pointer ${
            isActive
                ? cat.activeClass
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
        }`;
        btn.textContent = cat.label;
        btn.onclick = () => {
            playPopSound(500);
            activeGarageCatId = cat.id;
            renderGarageTabs();
            renderGarageCards(cat.id);
        };
        tabsContainer.appendChild(btn);
    });
}

function renderGarageCards(catId) {
    const grid = document.getElementById('garage-grid');
    grid.innerHTML = '';
    const category = garageCategories.find(c => c.id === catId) || garageCategories[0];

    category.items.forEach(item => {
        const card = document.createElement('button');
        card.className = `btn-bounce pop-in ${item.bg} border-4 ${item.border} rounded-3xl p-3.5 shadow-md flex flex-col items-center justify-center gap-0.5 cursor-pointer`;
        card.innerHTML = `
            <span class="text-4xl md:text-5xl mb-1">${item.emoji}</span>
            <span class="text-base md:text-lg font-bold text-slate-800 leading-tight text-center">${item.en}</span>
            <span class="text-xs font-semibold text-slate-500 text-center">${item.id}</span>
        `;
        card.onclick = () => {
            playPopSound(540);
            speakEnglish(item.en, 0.82);
        };
        grid.appendChild(card);
    });
}

/* ==============================================================
   8B. LEARNING TIMER (5m, 10m default, 15m)
   ============================================================== */
let timerTotalSeconds = 10 * 60;
let timerRemainingSeconds = timerTotalSeconds;
let timerInterval = null;
let timerRunning = false;

function updateTimerDisplay() {
    const mins = Math.floor(timerRemainingSeconds / 60);
    const secs = timerRemainingSeconds % 60;
    document.getElementById('timer-display').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function setTimerPreset(minutes) {
    pauseTimer();
    timerTotalSeconds = minutes * 60;
    timerRemainingSeconds = timerTotalSeconds;
    updateTimerDisplay();
    playPopSound(520);

    document.querySelectorAll('.timer-preset-btn').forEach(btn => {
        if (parseInt(btn.dataset.min, 10) === minutes) {
            btn.className = 'timer-preset-btn text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 cursor-pointer transition';
        } else {
            btn.className = 'timer-preset-btn text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-slate-600 hover:bg-amber-200 cursor-pointer transition';
        }
    });
}

function toggleTimer() {
    if (timerRunning) pauseTimer();
    else startTimer();
}

function startTimer() {
    if (timerRemainingSeconds <= 0) timerRemainingSeconds = timerTotalSeconds;
    timerRunning = true;
    const toggleBtn = document.getElementById('timer-toggle-btn');
    toggleBtn.textContent = '⏸️';
    toggleBtn.classList.remove('bg-emerald-500', 'hover:bg-emerald-400');
    toggleBtn.classList.add('bg-amber-500', 'hover:bg-amber-400');
    playPopSound(560);

    timerInterval = setInterval(() => {
        timerRemainingSeconds--;
        updateTimerDisplay();
        if (timerRemainingSeconds <= 0) {
            pauseTimer();
            onTimerComplete();
        }
    }, 1000);
}

function pauseTimer() {
    timerRunning = false;
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    const toggleBtn = document.getElementById('timer-toggle-btn');
    if (toggleBtn) {
        toggleBtn.textContent = '▶️';
        toggleBtn.classList.remove('bg-amber-500', 'hover:bg-amber-400');
        toggleBtn.classList.add('bg-emerald-500', 'hover:bg-emerald-400');
    }
}

function resetTimer() {
    pauseTimer();
    timerRemainingSeconds = timerTotalSeconds;
    updateTimerDisplay();
    playPopSound(440);
}

function playCheerfulChime() {
    try {
        initAudio();
        const melody = [523.25, 659.25, 783.99, 1046.50, 783.99, 1046.50];
        const times = [0, 0.14, 0.28, 0.42, 0.62, 0.78];
        melody.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime + times[i]);
            gain.gain.setValueAtTime(0.2, audioCtx.currentTime + times[i]);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + times[i] + 0.3);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(audioCtx.currentTime + times[i]);
            osc.stop(audioCtx.currentTime + times[i] + 0.32);
        });
    } catch (e) {}
}

function onTimerComplete() {
    playCheerfulChime();
    launchConfetti(90);
    document.getElementById('timer-modal').classList.remove('hidden');
    speakEnglish("Time is up, Champion Keenan! Great job today. Time to take a break!", 0.88);
}

function claimTimerBonus() {
    addStar(1);
    playSuccessSound();
    launchConfetti(50);
    closeTimerModal();
}

function closeTimerModal() {
    document.getElementById('timer-modal').classList.add('hidden');
    resetTimer();
}

/* ==============================================================
   9. WIN / CELEBRATION SCREEN
   ============================================================== */
function showWinScreen(lastMode) {
    addTrophy(1);
    showScreen('win');
    playSuccessSound();
    launchConfetti(120);
    speakEnglish("You win, Keenan! You earned a new trophy! Awesome job!", 0.88);

    const againBtn = document.getElementById('btn-play-again');
    if (lastMode === 'speak') {
        againBtn.onclick = startSpeakGame;
        document.getElementById('win-subtitle').textContent = "Keenan berani bicara Bahasa Inggris dengan lantang! Dapat 1 Trofi baru! 🎉";
    } else {
        againBtn.onclick = startCountGame;
        document.getElementById('win-subtitle').textContent = "Hebat sekali berhitungnya! Keenan dapat 1 Trofi baru! 🎉";
    }
}

window.onload = () => {
    updateScoreUI();
    updateTimerDisplay();
};