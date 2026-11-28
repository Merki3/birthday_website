document.addEventListener('DOMContentLoaded', () => {
    const stages = {
        1: document.getElementById('stage-1'),
        2: document.getElementById('stage-2'),
        3: document.getElementById('stage-3'),
        4: document.getElementById('stage-4')
    };

    function showStage(stageNumber) {
        Object.values(stages).forEach((el) => el.classList.remove('active'));
        stages[stageNumber].classList.add('active');
        stages[stageNumber].scrollTop = 0;
    }

    /* ==================== INSTANT BACKGROUND MUSIC CONTROLLER ==================== */
    const BG_VIDEO_ID = 'lEFpxCyc3U4';
    const ED_VIDEO_ID = '2Vv-BfVoq4g';

    const bgMusicToggle = document.getElementById('bg-music-toggle');
    const bgMusicLabel = document.getElementById('bg-music-label');
    const eqBars = document.getElementById('eq-bars');

    let bgPlayer = null;
    let bgPlayerReady = false;
    let bgMusicWanted = true;
    let bgMusicPlaying = false;
    let edMusicActive = false;

    function updateMusicUI(isPlaying, customText) {
        bgMusicPlaying = isPlaying;
        if (customText) {
            bgMusicLabel.textContent = customText;
        } else {
            bgMusicLabel.textContent = isPlaying ? 'BG Music: On' : 'BG Music: Off';
        }
        eqBars.classList.toggle('playing', isPlaying || edMusicActive);
    }

    function startBgMusic() {
        if (!bgMusicWanted || edMusicActive) return;
        if (bgPlayer && bgPlayerReady) {
            bgPlayer.unMute();
            bgPlayer.setVolume(70);
            bgPlayer.playVideo();
        }
    }

    function pauseBgMusic() {
        if (bgPlayer && bgPlayerReady) {
            bgPlayer.pauseVideo();
        }
        updateMusicUI(false, edMusicActive ? 'Playing: Perfect' : 'BG Music: Off');
    }

    function initYouTubePlayer() {
        bgPlayer = new YT.Player('bg-music-slot', {
            height: '200',
            width: '200',
            videoId: BG_VIDEO_ID,
            playerVars: {
                autoplay: 1,
                loop: 1,
                playlist: BG_VIDEO_ID,
                controls: 0,
                rel: 0,
                playsinline: 1
            },
            events: {
                onReady: (event) => {
                    bgPlayerReady = true;
                    event.target.setVolume(70);
                    if (bgMusicWanted && !edMusicActive) {
                        event.target.playVideo();
                    }
                },
                onStateChange: (event) => {
                    if (event.data === YT.PlayerState.PLAYING) {
                        updateMusicUI(true);
                    } else if (
                        event.data === YT.PlayerState.PAUSED ||
                        event.data === YT.PlayerState.UNSTARTED
                    ) {
                        if (!edMusicActive) {
                            updateMusicUI(false);
                        }
                    }
                }
            }
        });
    }

    window.onYouTubeIframeAPIReady = initYouTubePlayer;

    if (window.YT && window.YT.Player) {
        initYouTubePlayer();
    } else {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
    }

    ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
        document.addEventListener(
            evt,
            () => {
                if (bgMusicWanted && !bgMusicPlaying && !edMusicActive) {
                    startBgMusic();
                }
            },
            { passive: true }
        );
    });

    bgMusicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (edMusicActive) return;
        if (bgMusicPlaying) {
            bgMusicWanted = false;
            pauseBgMusic();
        } else {
            bgMusicWanted = true;
            startBgMusic();
        }
    });

    /* ==================== IMAGE FALLBACK LABELS ==================== */
    document.querySelectorAll('img[data-label]').forEach((img) => {
        img.addEventListener('error', () => {
            const slot = img.parentElement;
            const label = img.getAttribute('data-label');
            img.remove();
            const span = document.createElement('span');
            span.className = 'photo-fallback-label';
            span.textContent = label;
            slot.appendChild(span);
        });
    });

    /* ==================== STAGE 1: NOVEMBER NOTEBOOK CALENDAR ==================== */
    const calendarGrid = document.getElementById('calendar-grid');
    for (let day = 1; day <= 30; day++) {
        if (day === 28) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'day-28-btn';
            btn.setAttribute('aria-label', 'November 28 Birthday');
            btn.innerHTML = `
        <span class="day-28-num">28</span>
        <span class="day-28-ring"></span>
        <span class="bday-gif-cake">🎂</span>
        <span class="bday-gif-sparkle">✨</span>
        <span class="click-me-tooltip">Click me ✨</span>
      `;
            btn.addEventListener('click', () => {
                startBgMusic();
                showStage(2);
                startTypewriter();
            });
            calendarGrid.appendChild(btn);
        } else {
            const cell = document.createElement('div');
            cell.className = 'day-cell';
            cell.textContent = String(day);
            calendarGrid.appendChild(cell);
        }
    }

    /* ==================== STAGE 2: TYPEWRITER, CANDLE & CELEBRATION ==================== */
    const wishHeading = document.getElementById('wish-typewriter');
    const wishMessage = 'Before we continue, make a wish';
    let typingStarted = false;

    function startTypewriter() {
        if (typingStarted) return;
        typingStarted = true;
        wishHeading.textContent = '';
        let index = 0;
        const timer = setInterval(() => {
            wishHeading.textContent += wishMessage.charAt(index);
            index += 1;
            if (index >= wishMessage.length) {
                clearInterval(timer);
            }
        }, 65);
    }

    const candleBtn = document.getElementById('candle-btn');
    const candleFlame = document.getElementById('candle-flame');
    const smokeGroup = document.getElementById('smoke-group');
    const blowInstruction = document.getElementById('blow-instruction');
    const balloonsLayer = document.getElementById('balloons-layer');
    const popperLeft = document.getElementById('popper-left');
    const popperRight = document.getElementById('popper-right');
    const canvas = document.getElementById('celebration-canvas');
    const ctx = canvas.getContext('2d');
    let candleBlown = false;

    function launchBalloons() {
        const colors = ['#800020', '#D4AF37', '#F6D8DC', '#5A0E24', '#F3D678'];
        for (let i = 0; i < 16; i++) {
            const balloon = document.createElement('div');
            balloon.className = 'balloon-item';
            balloon.style.left = `${Math.random() * 90 + 3}%`;
            balloon.style.background = colors[i % colors.length];
            balloon.style.animationDelay = `${Math.random() * 0.6}s`;
            balloonsLayer.appendChild(balloon);
        }
    }

    function launchConfetti() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const colors = ['#D4AF37', '#F3D678', '#F6D8DC', '#800020', '#FFFFFF'];
        const pieces = Array.from({ length: 110 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height,
            w: Math.random() * 9 + 5,
            h: Math.random() * 6 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            vy: Math.random() * 4 + 2.5,
            vx: (Math.random() - 0.5) * 3,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.14
        }));

        let frameId;
        function render() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            pieces.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                p.angle += p.spin;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });
            frameId = requestAnimationFrame(render);
        }
        render();
        setTimeout(() => {
            cancelAnimationFrame(frameId);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 3300);
    }

    candleBtn.addEventListener('click', () => {
        if (candleBlown) return;
        candleBlown = true;

        candleFlame.classList.add('extinguished');
        smokeGroup.classList.add('rising');
        blowInstruction.textContent = 'Happy 22nd Birthday! ✨';

        popperLeft.classList.add('burst-left');
        popperRight.classList.add('burst-right');
        launchBalloons();
        launchConfetti();

        setTimeout(() => {
            showStage(3);
        }, 3100);
    });

    /* ==================== STAGE 3 -> STAGE 4 ==================== */
    stages[3].addEventListener('click', () => {
        showStage(4);
    });

    /* ==================== STAGE 4: 4 FEATURE BOXES ==================== */
    const modalLetter = document.getElementById('modal-letter');
    const envelopeStep = document.getElementById('envelope-step');
    const peekingEnvelope = document.getElementById('peeking-envelope');
    const fullLetterStep = document.getElementById('full-letter-step');

    const modalMusic = document.getElementById('modal-music');
    const ytSlot = document.getElementById('youtube-player-slot');

    const modalFlowers = document.getElementById('modal-flowers');
    const bouquetStage = document.getElementById('bouquet-stage');
    const petalDetailCard = document.getElementById('petal-detail-card');
    const petalDetailTitle = document.getElementById('petal-detail-title');
    const petalDetailText = document.getElementById('petal-detail-text');
    const closePetalBtn = document.getElementById('close-petal-btn');
    const flowersBackBtn = document.getElementById('flowers-back-btn');

    const modalCamera = document.getElementById('modal-camera');
    const cameraBackBtn = document.getElementById('camera-back-btn');
    const galleryFrames = Array.from(document.querySelectorAll('.gallery-frame'));
    const teddyCompanion = document.getElementById('teddy-companion');
    let teddyTimer = null;
    let currentPhotoIdx = 0;

    const petalStories = {
        moon: {
            title: 'Moon',
            text: 'You remind me of the moon—a quiet, effortless beauty that makes everything brighter without even trying. Just like the moon, you are special and worthy of admiration in every single phase, even on your quietest days.'
        },
        sea: {
            title: 'The Sea',
            text: 'Like the ocean you love, your spirit is deep, refreshing, and full of calm strength—capable of bringing peace to everyone lucky enough to stand beside you.'
        },
        wildflower: {
            title: 'Wildflower',
            text: 'You bloom with natural grace wherever life plants you, proving that genuine beauty never needs to be forced or rushed.'
        },
        road: {
            title: 'Open Road',
            text: 'Like a joyride under open skies, your adventurous soul reminds us to embrace freedom, chase horizons, and enjoy every mile of the journey.'
        },
        sunshine: {
            title: 'Sunshine',
            text: 'Your warmth lights up ordinary days, turning simple moments into memories that stay bright long after the day ends.'
        },
        light: {
            title: 'Guiding Light',
            text: 'As a future educator, every lesson and act of kindness you share is a seed that will grow into something meaningful in someone else’s life.'
        }
    };

    function moveTeddyTo(index) {
        currentPhotoIdx = index;
        galleryFrames.forEach((frame, i) => {
            frame.classList.toggle('admired', i === index);
        });
        const targetFrame = galleryFrames[index];
        const rowRect = targetFrame.parentElement.getBoundingClientRect();
        const frameRect = targetFrame.getBoundingClientRect();
        if (rowRect.width > 0) {
            const centerPercent = ((frameRect.left - rowRect.left + frameRect.width / 2) / rowRect.width) * 100;
            teddyCompanion.style.left = `${centerPercent}%`;
        }
    }

    function startTeddyTour() {
        moveTeddyTo(0);
        clearInterval(teddyTimer);
        teddyTimer = setInterval(() => {
            const next = (currentPhotoIdx + 1) % galleryFrames.length;
            moveTeddyTo(next);
        }, 2600);
    }

    function stopTeddyTour() {
        clearInterval(teddyTimer);
        teddyTimer = null;
    }

    galleryFrames.forEach((frame, idx) => {
        frame.addEventListener('click', (e) => {
            e.stopPropagation();
            moveTeddyTo(idx);
        });
    });

    document.querySelectorAll('.feature-box').forEach((box) => {
        box.addEventListener('click', () => {
            const feature = box.getAttribute('data-feature');

            if (feature === 'letter') {
                envelopeStep.classList.remove('hidden');
                fullLetterStep.classList.add('hidden');
                modalLetter.classList.remove('hidden');
            }

            if (feature === 'music') {
                edMusicActive = true;
                pauseBgMusic();

                ytSlot.innerHTML = `
          <iframe
            width="200"
            height="200"
            src="https://www.youtube.com/embed/${ED_VIDEO_ID}?start=20&autoplay=1&rel=0"
            title="Perfect - Ed Sheeran"
            allow="autoplay; encrypted-media"
            allowfullscreen>
          </iframe>
        `;
                modalMusic.classList.remove('hidden');
            }

            if (feature === 'flowers') {
                petalDetailCard.classList.add('hidden');
                bouquetStage.classList.remove('blooming');
                void bouquetStage.offsetWidth;
                bouquetStage.classList.add('blooming');
                modalFlowers.classList.remove('hidden');
            }

            if (feature === 'camera') {
                modalCamera.classList.remove('hidden');
                requestAnimationFrame(() => startTeddyTour());
            }
        });
    });

    peekingEnvelope.addEventListener('click', (e) => {
        e.stopPropagation();
        envelopeStep.classList.add('hidden');
        fullLetterStep.classList.remove('hidden');
    });

    fullLetterStep.addEventListener('click', () => {
        modalLetter.classList.add('hidden');
    });

    modalMusic.addEventListener('click', () => {
        ytSlot.innerHTML = '';
        edMusicActive = false;
        modalMusic.classList.add('hidden');
        if (bgMusicWanted) {
            startBgMusic();
        } else {
            updateMusicUI(false);
        }
    });

    document.querySelectorAll('.petal-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const key = btn.getAttribute('data-petal');
            const data = petalStories[key];
            petalDetailTitle.textContent = data.title;
            petalDetailText.textContent = data.text;
            petalDetailCard.classList.remove('hidden');
        });
    });

    closePetalBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        petalDetailCard.classList.add('hidden');
    });

    petalDetailCard.addEventListener('click', (e) => {
        if (e.target === petalDetailCard) {
            petalDetailCard.classList.add('hidden');
        }
    });

    flowersBackBtn.addEventListener('click', () => {
        modalFlowers.classList.add('hidden');
    });

    cameraBackBtn.addEventListener('click', () => {
        stopTeddyTour();
        modalCamera.classList.add('hidden');
    });
});
