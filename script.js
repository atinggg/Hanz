// ==========================================
// INTERACTIVE BIRTHDAY WEBSITE
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  const audioController = createAudioController('./assets/about-you.mp3');

  safeRun(() => initIntroGate(audioController));
  safeRun(initGiftBoxes);
  safeRun(() => initMusicPlayer(audioController));
  safeRun(initCardSlider);
  safeRun(initPhotoGallery);
  safeRun(initSurpriseCard);
  safeRun(initFinalQuestion);
});

function safeRun(fn) {
  try {
    fn();
  } catch (err) {
    console.warn('Fitur dilewati sementara:', err);
  }
}

// ==========================================
// 0. AUDIO CONTROLLER ("ABOUT YOU")
// ==========================================
function createAudioController(src) {
  const audio = new Audio(src);
  audio.loop = true;
  audio.preload = 'auto';

  let isPlaying = false;
  let isMuted = false;
  const listeners = new Set();

  const notify = () => {
    listeners.forEach((cb) => cb({ isPlaying, isMuted }));
  };

  const play = () => {
    return audio
      .play()
      .then(() => {
        isPlaying = true;
        notify();
      })
      .catch(() => {
        isPlaying = false;
        notify();
      });
  };

  const pause = () => {
    audio.pause();
    isPlaying = false;
    notify();
  };

  const togglePlay = () => {
    if (audio.paused) {
      play();
    } else {
      pause();
    }
  };

  const toggleMute = () => {
    isMuted = !isMuted;
    audio.muted = isMuted;
    notify();
  };

  const subscribe = (cb) => {
    listeners.add(cb);
    cb({ isPlaying, isMuted });
  };

  return { play, pause, togglePlay, toggleMute, subscribe };
}

function initMusicPlayer(audioController) {
  const playPauseBtn = document.getElementById('playPauseBtn');
  const muteBtn = document.getElementById('muteBtn');
  if (!playPauseBtn || !muteBtn) return;

  playPauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    audioController.togglePlay();
  });

  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    audioController.toggleMute();
  });

  audioController.subscribe(({ isPlaying, isMuted }) => {
    playPauseBtn.textContent = isPlaying ? '⏸️' : '▶️';
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
  });
}

// ==========================================
// 1. INTRO GATE (MASUKKAN NAMA DI AWAL)
// ==========================================
function getStoredName() {
  try {
    const val = localStorage.getItem('birthdayUserName');
    return val && val.trim() ? val.trim() : 'Sayang';
  } catch {
    return 'Sayang';
  }
}

function initIntroGate(audioController) {
  const introGate = document.getElementById('introGate');
  const introForm = document.getElementById('introNameForm');
  const introInput = document.getElementById('introNameInput');
  const mainContent = document.getElementById('mainContent');
  const nameInQuote = document.getElementById('nameInQuote');

  if (!introGate || !introForm || !introInput || !mainContent) return;

  introForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cleanName = introInput.value.trim();
    if (!cleanName) return;

    try {
      localStorage.setItem('birthdayUserName', cleanName);
    } catch {
      // Abaikan jika storage diblokir
    }

    if (nameInQuote) {
      nameInQuote.textContent = cleanName;
    }

    introGate.style.display = 'none';
    mainContent.style.display = 'flex';
    audioController.play();
  });
}

// ==========================================
// 2. FALLING GIFT BOXES BACKGROUND
// ==========================================
function initGiftBoxes() {
  const giftBoxes = document.querySelectorAll('.gift-box');
  if (!giftBoxes.length) return;

  const colors = ['#FFB6C1', '#FF69B4', '#FFD700', '#F4A4B8', '#FFE4E1'];

  giftBoxes.forEach((box, index) => {
    box.style.background = colors[index % colors.length];
    const startLeft = Math.random() * 88 + 4;
    const duration = Math.random() * 4 + 6;
    const delay = Math.random() * 4;

    box.style.setProperty('--start-left', `${startLeft}%`);
    box.style.animationDuration = `${duration}s`;
    box.style.animationDelay = `-${delay}s`;
  });
}

// ==========================================
// 3. SLIDABLE PHOTO CARDS (BISA DIGESER)
// ==========================================
function initCardSlider() {
  const track = document.getElementById('cardTrack');
  const prevBtn = document.getElementById('prevCardBtn');
  const nextBtn = document.getElementById('nextCardBtn');
  const dotsContainer = document.getElementById('sliderDots');

  if (!track) return;
  const slides = Array.from(track.children);
  const total = slides.length;
  if (!total) return;

  let currentIndex = 0;
  let startX = 0;
  let deltaX = 0;
  let isDragging = false;
  let movedDistance = 0;

  const dots = slides.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slider-dot';
    dot.setAttribute('aria-label', `Kartu ${idx + 1}`);
    dot.addEventListener('click', () => goTo(idx));
    if (dotsContainer) dotsContainer.appendChild(dot);
    return dot;
  });

  const updateUI = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  };

  const goTo = (index) => {
    currentIndex = (index + total) % total;
    updateUI();
  };

  if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  // Geser dengan jari / mouse
  const onPointerDown = (e) => {
    isDragging = true;
    startX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    deltaX = 0;
    movedDistance = 0;
    track.style.transition = 'none';
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    const currentX = e.clientX ?? e.touches?.[0]?.clientX ?? startX;
    deltaX = currentX - startX;
    movedDistance = Math.max(movedDistance, Math.abs(deltaX));
    const width = track.clientWidth || 1;
    const offsetPercent = -(currentIndex * 100) + (deltaX / width) * 100;
    track.style.transform = `translateX(${offsetPercent}%)`;
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)';

    if (deltaX < -50) {
      goTo(currentIndex + 1);
    } else if (deltaX > 50) {
      goTo(currentIndex - 1);
    } else {
      updateUI();
    }

    // Cegah klik modal jika pengguna baru saja menggeser kartu
    if (movedDistance > 12) {
      track.dataset.justSwiped = 'true';
      setTimeout(() => {
        delete track.dataset.justSwiped;
      }, 60);
    }
  };

  track.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  updateUI();
}

// ==========================================
// 4. PHOTO GALLERY WITH ZOOM MODAL
// ==========================================
function initPhotoGallery() {
  const track = document.getElementById('cardTrack');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.querySelector('.modal');
  const modalImg = document.querySelector('.modal-img');
  if (!galleryItems.length || !modal || !modalImg) return;

  let captionEl = modal.querySelector('.modal-caption');
  if (!captionEl) {
    captionEl = document.createElement('div');
    captionEl.className = 'modal-caption';
    modal.appendChild(captionEl);
  }

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modal.classList.contains('active')) {
        modal.style.display = 'none';
      }
    }, 250);
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      if (track && track.dataset.justSwiped === 'true') return;
      const img = item.querySelector('img');
      if (!img) return;

      modalImg.src = img.currentSrc || img.src;
      modalImg.alt = img.alt || 'Foto kenangan';
      captionEl.textContent = item.getAttribute('data-caption') || '';

      modal.style.display = 'flex';
      requestAnimationFrame(() => {
        modal.classList.add('active');
      });
      document.body.style.overflow = 'hidden';
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

// ==========================================
// 5. SURPRISE CARD
// ==========================================
function initSurpriseCard() {
  const surpriseBtn = document.querySelector('.surprise-btn');
  const finalQuestion = document.getElementById('finalQuestion');
  if (!surpriseBtn || !finalQuestion) return;

  surpriseBtn.addEventListener('click', () => {
    if (surpriseBtn.parentElement) {
      surpriseBtn.parentElement.style.display = 'none';
    }
    finalQuestion.style.display = 'block';
    finalQuestion.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// ==========================================
// 6. FINAL QUESTION - INTERACTIVE BUTTONS
// ==========================================
function initFinalQuestion() {
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');
  const finalQuestion = document.getElementById('finalQuestion');
  const container = document.querySelector('.container') || document.body;

  if (!btnYes || !btnNo || !finalQuestion) return;

  let noClickCount = 0;
  let yesFontPx = 16;
  let yesPadY = 13;
  let yesPadX = 30;
  let noFontPx = 16;

  const noTexts = [
    'tidak',
    'masa tidak? 🥺',
    'coba klik yang iya dong',
    'tombol iya makin gede tuh!',
    'udah nggak bisa nolak lagi 😝',
    'tinggal pencet iya ya sayang'
  ];

  btnYes.style.fontSize = `${yesFontPx}px`;
  btnYes.style.padding = `${yesPadY}px ${yesPadX}px`;
  btnNo.style.fontSize = `${noFontPx}px`;

  const launchConfetti = () => {
    const oldCanvas = document.getElementById('confetti-canvas');
    if (oldCanvas) oldCanvas.remove();

    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const colors = ['#FF69B4', '#FFB6C1', '#FFD700', '#FF1493', '#F8BBD0'];
    const particles = Array.from({ length: 120 }, () => ({
      isRect: Math.random() > 0.5,
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 4 + 2.5,
      speedX: Math.random() * 3 - 1.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.15,
      opacity: 1
    }));

    let frameId = null;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let anyVisible = false;

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.angle += p.spin;
        if (p.y > canvas.height * 0.75) {
          p.opacity = Math.max(0, p.opacity - 0.02);
        }

        if (p.y < canvas.height + 40 && p.opacity > 0) {
          anyVisible = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;

          if (p.isRect) {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, Math.min(p.w, p.h) / 2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      });

      if (anyVisible) {
        frameId = requestAnimationFrame(animate);
      } else {
        window.removeEventListener('resize', resizeCanvas);
        if (frameId) cancelAnimationFrame(frameId);
        canvas.remove();
      }
    };

    animate();
  };

  btnNo.addEventListener('click', () => {
    noClickCount += 1;

    yesFontPx = Math.min(54, yesFontPx + 7);
    yesPadY = Math.min(44, yesPadY + 6);
    yesPadX = Math.min(96, yesPadX + 14);
    noFontPx = Math.max(10, noFontPx - 1);

    btnYes.style.transition = 'all 0.22s ease';
    btnYes.style.fontSize = `${yesFontPx}px`;
    btnYes.style.padding = `${yesPadY}px ${yesPadX}px`;

    btnNo.style.transition = 'all 0.22s ease';
    btnNo.style.fontSize = `${noFontPx}px`;

    const textIndex = Math.min(noClickCount, noTexts.length - 1);
    btnNo.textContent = noTexts[textIndex];

    if (noClickCount >= 6) {
      btnNo.style.display = 'none';
    }
  });

  btnYes.addEventListener('click', () => {
    const userName = getStoredName();
    finalQuestion.style.display = 'none';

    launchConfetti();

    const existingMsg = container.querySelector('.final-celebration-message');
    if (existingMsg) existingMsg.remove();

    const messageContainer = document.createElement('div');
    messageContainer.className = 'final-celebration-message';
    messageContainer.style.textAlign = 'center';
    messageContainer.style.padding = '28px 16px';
    messageContainer.style.color = '#2D3436';

    const mainLine = document.createElement('p');
    mainLine.style.fontSize = '1.8rem';
    mainLine.style.lineHeight = '1.4';
    mainLine.style.fontWeight = '600';
    mainLine.textContent = 'sayanggg, akuu cintaa samaa kamuuu,jangann tinggalinn akuu yaaa 😕😕';

    const subLine = document.createElement('p');
    subLine.style.fontSize = '1.1rem';
    subLine.style.marginTop = '12px';
    subLine.style.fontStyle = 'italic';
    subLine.style.color = '#636E72';
    subLine.textContent = `Selamat ulang tahun ${userName}, semoga sehat selalu dan selalu bahagia ya.`;

    messageContainer.appendChild(mainLine);
    messageContainer.appendChild(subLine);
    container.appendChild(messageContainer);
  });
}
