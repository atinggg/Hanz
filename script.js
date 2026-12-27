// ==========================================
// INTERACTIVE BIRTHDAY WEBSITE
// ==========================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  initGiftBoxes();
  initMusicPlayer();
  initPhotoGallery();
  initSurpriseCard();
  initFinalQuestion();
});

// ==========================================
// Get stored name or prompt for it
// ==========================================
function getUserName() {
  const storedName = localStorage.getItem('birthdayUserName');
  if (storedName) return storedName;

  // Prompt user for name
  const name = prompt('Masukkan nama orang yang sayang untuk diucapkan selamat ulang tahun:');
  if (name && name.trim()) {
    localStorage.setItem('birthdayUserName', name.trim());
    return name.trim();
  }
  return 'Kasih Sayang'; // fallback
}

// Set name from the form input
function setUserName() {
  const input = document.getElementById('nameInput');
  const name = input.value.trim();
  if (name) {
    localStorage.setItem('birthdayUserName', name);
    // Hide the input section
    const nameSection = document.querySelector('.name-input-section');
    if (nameSection) {
      nameSection.style.display = 'none';
    }
    // Update the name in the romantic quote
    const nameInQuote = document.getElementById('nameInQuote');
    if (nameInQuote) {
      nameInQuote.textContent = name;
    }
  }
}

// ==========================================
// 1. FALLING GIFT BOXES BACKGROUND
// ==========================================
function initGiftBoxes() {
  const giftBoxes = document.querySelectorAll('.gift-box');
  const colors = ['#FFB6C1', '#FF69B4', '#FFD700', '#FF69B4', '#FFB6C1'];

  giftBoxes.forEach((box, index) => {
    // Randomize color
    box.style.background = colors[index % colors.length];

    // Randomize start position and animation duration
    const startLeft = Math.random() * 80 + 5; // 5% to 85%
    const duration = Math.random() * 4 + 6; // 6 to 10 seconds

    box.style.setProperty('--start-left', `${startLeft}%`);
    box.style.animationDuration = `${duration}s`;

    // Randomize rotation speed
    const rotationSpeed = Math.random() * 30 + 60; // 60 to 90 degrees per second
    box.style.animationTimingFunction = `cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
  });
}

// ==========================================
// 2. MUSIC PLAYER
// ==========================================
function initMusicPlayer() {
  const playPauseBtn = document.getElementById('playPauseBtn');
  const muteBtn = document.getElementById('muteBtn');
  const musicPlayer = document.getElementById('musicPlayer');

  let isPlaying = false;
  let isMuted = false;

  // Create audio element
  const audio = new Audio();
  audio.src = './assets/about-you.mp3';
  audio.loop = true;
  audio.preload = 'auto';

  // Check if audio is supported and try to play
  function tryPlay() {
    if (isPlaying) {
      audio.play().catch(() => {
        // Autoplay prevented - user needs to interact
        playPauseBtn.textContent = '🎵';
        isPlaying = false;
      });
    } else {
      audio.pause();
    }
  }

  playPauseBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playPauseBtn.textContent = isPlaying ? '⏸️' : '🎵';
    tryPlay();
  });

  muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
    audio.muted = isMuted;
  });

  // Handle user interaction to enable autoplay
  const enableAutoplay = () => {
    if (!isPlaying) {
      isPlaying = true;
      playPauseBtn.textContent = '⏸️';
      tryPlay();
    }
    // Remove event listeners after first interaction
    document.removeEventListener('click', enableAutoplay);
    document.removeEventListener('keydown', enableAutoplay);
  };

  document.addEventListener('click', enableAutoplay);
  document.addEventListener('keydown', enableAutoplay);
}

// ==========================================
// 3. PHOTO GALLERY WITH ZOOM MODAL
// ==========================================
function initPhotoGallery() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.querySelector('.modal');
  const modalImg = document.querySelector('.modal-img');
  const body = document.body;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.getAttribute('data-caption');

      modalImg.src = img.src;
      modal.style.display = 'flex';

      // Add caption
      let captionEl = modal.querySelector('.modal-caption');
      if (!captionEl) {
        captionEl = document.createElement('div');
        captionEl.className = 'modal-caption';
        captionEl.textContent = caption;
        modal.appendChild(captionEl);
      } else {
        captionEl.textContent = caption;
      }

      // Show modal
      modal.classList.add('active');
      body.style.overflow = 'hidden';
    });
  });

  // Close modal on click outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      body.style.overflow = '';
      setTimeout(() => { modal.style.display = 'none'; }, 300);
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      modal.classList.remove('active');
      body.style.overflow = '';
      setTimeout(() => { modal.style.display = 'none'; }, 300);
    }
  });
}

// ==========================================
// 4. SURPRISE CARD
// ==========================================
function initSurpriseCard() {
  const surpriseBtn = document.querySelector('.surprise-btn');
  const finalQuestion = document.getElementById('finalQuestion');

  surpriseBtn.addEventListener('click', () => {
    // Hide surprise card, show final question
    surpriseBtn.parentElement.style.display = 'none';
    finalQuestion.style.display = 'block';
    finalQuestion.scrollInto({ behavior: 'smooth' });
  });
}

// ==========================================
// 5. FINAL QUESTION - INTERACTIVE BUTTONS
// ==========================================
function initFinalQuestion() {
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');
  const finalQuestion = document.getElementById('finalQuestion');
  const container = document.querySelector('.container');

  const userName = getUserName(); // Get name from localStorage or prompt

  let noClickCount = 0;
  const maxNoClicks = 5; // After 5 clicks, "iya" button starts growing

  // Check if audio context is ready for confetti
  let audioContextReady = false;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      new AudioContext();
      audioContextReady = true;
    }
  } catch (e) {}

  // Create confetti canvas
  const createConfettiCanvas = () => {
    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);
    return canvas;
  };

  // Confetti system
  const launchConfetti = () => {
    const canvas = createConfettiCanvas();
    const ctx = canvas.getContext('2d');
    const particles = [];
    const particleCount = 100;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particle colors - romantic palette
    const colors = ['#FF69B4', '#FFB6C1', '#FFD700', '#FF1493', '#DA70D6'];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      const shape = Math.random() > 0.5 ? 'rect' : 'circle';

      particles.push({
        type: shape,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        width: Math.random() * 10 + 5,
        height: Math.random() * 10 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 10 + 5,
        speedX: Math.random() * 4 - 2,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 5 - 2.5,
        opacity: 1,
        fadeSpeed: Math.random() * 0.01 + 0.005,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        // Update position
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.fadeSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;

        if (p.type === 'rect') {
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        } else {
          ctx.beginPath();
          const radius = Math.max(0.1, Math.min(p.width, p.height) / 2);
          ctx.arc(0, 0, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      if (particles.some(p => p.y < canvas.height + 100)) {
        requestAnimationFrame(animate);
      } else {
        // Clean up
        setTimeout(() => { canvas.remove(); }, 1000);
      }
    };

    animate();
  };

  // Grow button logic
  const growButton = (btn) => {
    const currentFontSize = parseFloat(window.getComputedStyle(btn, null).getPropertyValue('font-size'));
    const newSize = currentFontSize * 1.15;
    btn.style.fontSize = `${newSize}px`;
    btn.style.transition = 'font-size 0.2s';
  };

  shrinkButton = (btn) => {
    const currentFontSize = parseFloat(window.getComputedStyle(btn, null).getPropertyValue('font-size'));
    const newSize = currentFontSize * 0.9;
    btn.style.fontSize = `${newSize}px`;
    btn.style.transition = 'font-size 0.2s';
  };

  btnYes.addEventListener('click', () => {
    // Show celebration
    finalQuestion.style.display = 'none';

    // Launch confetti
    if (audioContextReady) {
      launchConfetti();
    }

    // Show final message with user's name
    const messageContainer = document.createElement('div');
    messageContainer.style.textAlign = 'center';
    messageContainer.style.padding = '20px';
    messageContainer.style.fontFamily = "'Playfair Display', serif";
    messageContainer.style.color = '#2D3436';
    messageContainer.innerHTML = `
      <p style="font-size: 1.8rem; line-height: 1.3;">
        sayanggg, akuu cintaa samaa kamuuu,jangann tinggalinn akuu yaaa 😕😕
      </p>
      <p style="font-size: 1.2rem; margin-top: 10px; font-style: italic; color: #636E72;">
        💕 Selamat ulang tahun sayang, semoga kamu sehat selalu ya dan sayang sama akuu, aku doain semoga kamu bisa lebih baik kedepannya, jangan lupain aku ya sayang, muwah 💕
      </p>
      ${userName !== 'Kasih Sayang' ? `<p style="font-size: 1.5rem; margin-top: 15px; font-weight: bold; color: #FF69B4;">✨ ${userName} sayang! ✨</p>` : ''}
    `;

    // Remove any existing message
    const existingMsg = container.querySelector('.final-message');
    if (existingMsg) existingMsg.remove();

    container.appendChild(messageContainer);

    // Play victory sound if audio is available
    const victoryAudio = new Audio();
    victoryAudio.src = './assets/victory.mp3';
    victoryAudio.play().catch(() => {});
  });

  btnNo.addEventListener('click', () => {
    noClickCount++;

    // Shrink "tidak" button
    shrinkButton(btnNo);

    // Grow "iya" button after several clicks
    if (noClickCount >= maxNoClicks) {
      growButton(btnYes);
    }

    // After 3 clicks on "tidak", make it funny text
    if (noClickCount === 3) {
      btnNo.textContent = 'Tidak begitu sayang 😅';
    } else if (noClickCount >= 5) {
      btnNo.textContent = 'Wkwk cuma ngobrol aja 😂';
    }

    // Keep "tidak" button visible but smaller
    btnNo.style.transition = 'all 0.2s';
  });

  // Reset "iya" button to original size when page reloads/renders fresh
  btnYes.style.fontSize = '1rem';

  // Initial focus management
  btnYes.focus();
}
