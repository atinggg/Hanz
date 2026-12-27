# Birthday Website - Interactive

Interactive birthday website built with HTML, CSS, and JavaScript. Ready to deploy to GitHub Pages.

## 📁 Structure

```
birthday-website/
├── index.html        # Main HTML file
├── style.css         # All CSS styling and animations
├── script.js         # All interactivity and logic
└── assets/           # Folder for images and audio
    ├── about-you.mp3    # Background music file
    ├── foto1.jpg        # Photo 1 (recommended: 800x600px)
    ├── foto2.jpg        # Photo 2 (recommended: 800x600px)
    ├── foto3.jpg        # Photo 3 (recommended: 800x600px)
    └── foto4.jpg        # Photo 4 (recommended: 800x600px)
```

## 🎵 Music Setup

1. Place your `about-you.mp3` file in the `assets/` folder
2. The music player will auto-play when the user interacts with the page (required by browser autoplay policies)
3. Controls are in the top-right corner:
   - 🎵 - Play/Pause
   - 🔇 - Mute/Unmute

## 📷 Photo Gallery Setup

1. Place 4 photos in the `assets/` folder:
   - `foto1.jpg` - First photo
   - `foto2.jpg` - Second photo
   - `foto3.jpg` - Third photo
   - `foto4.jpg` - Fourth photo

2. Recommended dimensions: 800x600px for optimal gallery display

3. Photo captions are set in the HTML `data-caption` attribute:
   - Foto 1: `data-caption="Foto kita di Pulau Pari"`
   - Foto 2: `data-caption="Together in Jakarta"`
   - Foto 3: `data-caption="Candlelight dinner"`
   - Foto 4: `data-caption="Sunset moment"`

4. Click any photo to open the zoom modal with caption

## 🚀 GitHub Pages Deployment

1. Push this repository to GitHub
2. Go to Repository Settings → Pages
3. Select branch: `main` (or `master`) and folder: `/ (root)`
4. Your site will be available at `username.github.io/birthday-website` or `username.github.io`

All paths use relative URLs (`./assets/...`) so the site works correctly when hosted on GitHub Pages.

## 🎨 Design Notes

- **Color palette**: White (#FFFFFF) with pastel rose (#FFB6C1), blush pink (#FF69B4), and soft gold (#FFD700) accents
- **Typography**: Playfair Display for headings (elegant), Inter for body text (readable)
- **Background**: Falling gift boxes animation with gentle rotation
- **Responsive**: Works well on mobile and desktop