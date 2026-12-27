// =========================================
// 1. Animasi Kado Berjatuhan
// =========================================
const giftContainer = document.getElementById('gift-container');
const giftIcons = ['🎁', '🎀', '🤍', '🎁', '✨'];

function createFallingGift() {
  const gift = document.createElement('span');
  gift.className = 'falling-gift';
  gift.textContent = giftIcons[Math.floor(Math.random() * giftIcons.length)];
  gift.style.left = `${Math.random() * 100}vw`;
  gift.style.fontSize = `${18 + Math.random() * 18}px`;
  gift.style.animationDuration = `${7 + Math.random() * 8}s`;
  gift.style.animationDelay = `${Math.random() * 2}s`;
  giftContainer.appendChild(gift);

  setTimeout(() => {
    gift.remove();
  }, 17000);
}

for (let i = 0; i < 14; i++) {
  setTimeout(createFallingGift, i * 450);
}
setInterval(createFallingGift, 1100);

// =========================================
// 2. Kontrol Musik Latar ("About You")
// =========================================
const bgMusic = document.getElementById('bg-music');
const playPauseBtn = document.getElementById('play-pause-btn');
const muteBtn = document.getElementById('mute-btn');
let isPlaying = false;

function updateMusicButtons() {
  playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
  muteBtn.textContent = bgMusic.muted ? '🔇' : '🔊';
}

function tryPlayMusic() {
  bgMusic
    .play()
    .then(() => {
      isPlaying = true;
      updateMusicButtons();
    })
    .catch(() => {
      // Browser memblokir autoplay sampai ada interaksi pengguna
    });
}

playPauseBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    tryPlayMusic();
  } else {
    bgMusic.pause();
    isPlaying = false;
    updateMusicButtons();
  }
});

muteBtn.addEventListener('click', () => {
  bgMusic.muted = !bgMusic.muted;
  updateMusicButtons();
});

// =========================================
// 3. Tombol Kartu Kejutan & Animasi Scroll
// =========================================
const openSurpriseBtn = document.getElementById('open-surprise-btn');
const surpriseSection = document.getElementById('surprise-section');

openSurpriseBtn.addEventListener('click', () => {
  tryPlayMusic();
  surpriseSection.classList.remove('hidden');
  surpriseSection.querySelector('.reveal')?.classList.add('visible');
  surpriseSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  openSurpriseBtn.textContent = 'Kartu Sudah Dibuka 🤍';
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// =========================================
// 4. Galeri 4 Foto (Modal Zoom)
// =========================================
const photoModal = document.getElementById('photo-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalCaption = document.getElementById('modal-caption');
const modalClose = document.getElementById('modal-close');
const modalBackdrop = document.getElementById('modal-backdrop');

document.querySelectorAll('.photo-card').forEach((card) => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    modalImg.src = img.src;
    modalTitle.textContent = card.dataset.title || '';
    modalCaption.textContent = card.dataset.caption || '';
    photoModal.classList.remove('hidden');
  });
});

function closePhotoModal() {
  photoModal.classList.add('hidden');
}

modalClose.addEventListener('click', closePhotoModal);
modalBackdrop.addEventListener('click', closePhotoModal);

// =========================================
// 5. Logika Pertanyaan Akhir ("Iya" Membesar)
// =========================================
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const hintText = document.getElementById('hint-text');
const celebrationOverlay = document.getElementById('celebration-overlay');
const replayBtn = document.getElementById('replay-btn');

const noMessages = [
  'Yakin nih?',
  'Coba pikir lagi deh...',
  'Masa iya nggak sayang?',
  'Tombol iya-nya jadi makin besar nih!',
  'Jangan pencet tidak terus dong 🥺',
  'Sudah nggak ada pilihan lain nih!',
  'Tinggal pencet iya aja yaa'
];

let noClickCount = 0;
let yesScale = 1;

noBtn.addEventListener('click', () => {
  noClickCount += 1;
  yesScale += 0.45;

  yesBtn.style.transform = `scale(${yesScale})`;
  yesBtn.style.padding = `${14 + noClickCount * 6}px ${32 + noClickCount * 10}px`;

  const msgIndex = Math.min(noClickCount - 1, noMessages.length - 1);
  noBtn.textContent = noMessages[msgIndex];
  hintText.textContent = 'Sepertinya tombol "iya" makin susah ditolak...';

  // Setelah beberapa kali diklik, sembunyikan tombol "tidak"
  if (noClickCount >= 7) {
    noBtn.style.display = 'none';
    hintText.textContent = 'Sekarang tinggal tombol "iya" aja 🤍';
  }
});

yesBtn.addEventListener('click', () => {
  tryPlayMusic();
  celebrationOverlay.classList.remove('hidden');
  startConfetti();
});

replayBtn.addEventListener('click', () => {
  celebrationOverlay.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================
// 6. Efek Konfeti Sederhana
// =========================================
const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let animationFrameId = null;

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function startConfetti() {
  const colors = ['#d98296', '#f7e4e9', '#c9a96e', '#ffffff', '#e8a2b2'];
  confettiPieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    w: 6 + Math.random() * 6,
    h: 10 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: 2 + Math.random() * 3.5,
    speedX: (Math.random() - 0.5) * 2,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 8
  }));

  if (animationFrameId) cancelAnimationFrame(animationFrameId);

  function animate() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;
      if (p.y > confettiCanvas.height) {
        p.y = -20;
        p.x = Math.random() * confettiCanvas.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    animationFrameId = requestAnimationFrame(animate);
  }
  animate();
}
