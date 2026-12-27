// ==========================================
// INTERACTIVE BIRTHDAY WEBSITE
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  safeRun(initNameHandler);
  safeRun(initGiftBoxes);
  safeRun(initMusicPlayer);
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
// 0. NAME HANDLER
// ==========================================
function getUserName() {
  try {
    const storedName = localStorage.getItem('birthdayUserName');
    return storedName && storedName.trim() ? storedName.trim() : 'Sayang';
  } catch {
    return 'Sayang';
  }
}

function updateDisplayedName(name) {
  const nameInQuote = document.getElementById('nameInQuote');
  if (nameInQuote) {
    nameInQuote.textContent = name;
  }
}

function initNameHandler() {
  const savedName = getUserName();
  updateDisplayedName(savedName);

  const nameForm = document.getElementById('nameForm');
  const nameInput = document.getElementById('nameInput');
  const nameSection = document.querySelector('.name-input-section');

  if (nameForm && nameInput) {
    nameForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cleanName = nameInput.value.trim();
      if (!cleanName) return;

      try {
        localStorage.setItem('birthdayUserName', cleanName);
      } catch {
        // Abaikan jika storage diblokir browser
      }

      updateDisplayedName(cleanName);
      if (nameSection) {
        nameSection.style.display = 'none';
      }
    });
  }
}

// ==========================================
// 1. FALLING GIFT BOXES BACKGROUND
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
// 2. MUSIC PLAYER ("ABOUT YOU")
// ==========================================
function initMusicPlayer() {
  const playPauseBtn = document.getElementById('playPauseBtn');
  const muteBtn = document.getElementById('muteBtn');
  if (!playPauseBtn || !muteBtn) return;

  const audio = new Audio('./assets/about-you.mp3');
  audio.loop = true;
  audio.preload = 'auto';

  let isPlaying = false;
  let isMuted = false;

  const syncButtons = () => {
    playPauseBtn.textContent = isPlaying ? '⏸️' : '▶️';
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
  };

  const playAudio = () => {
    audio
      .play()
      .then(() => {
        isPlaying = true;
        syncButtons();
      })
      .catch(() => {
        isPlaying = false;
        syncButtons();
      });
  };

  playPauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (audio.paused) {
      playAudio();
    } else {
      audio.pause();
      isPlaying = false;
      syncButtons();
    }
  });

  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isMuted = !isMuted;
    audio.muted = isMuted;
    syncButtons();
  });

  syncButtons();
}

// ==========================================
// 3. PHOTO GALLERY WITH ZOOM MODAL
// ==========================================
function initPhotoGallery() {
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
// 4. SURPRISE CARD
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
// 5. FINAL QUESTION - INTERACTIVE BUTTONS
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
    const userName = getUserName();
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
