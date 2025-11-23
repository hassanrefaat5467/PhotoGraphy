# Photographer Landing Page

This is a modern, responsive photographer landing page built with **Bootstrap 5**. Features include a photo slider with autoplay, floating social media icons (WhatsApp, Instagram, Facebook), and a clean, professional design.

## Features

- **Bootstrap 5** framework for responsive design
- **Bootstrap Icons** for social media icons
- Custom photo slider with:
  - Autoplay (4.5 seconds per slide)
  - Previous/Next navigation buttons
  - Dot indicators for quick navigation
  - Keyboard support (Arrow keys)
  - Touch swipe support for mobile
- Floating social media buttons
- Responsive navbar with mobile menu
- About section with call-to-action
- Contact section with social links

## How to Open

1. Open **File Explorer** and navigate to:
   ```
   d:\ITI\FreeLance\PhotoGraphy
   ```
2. **Double-click** `index.html` to open in your default browser
   
   OR
   
   Right-click `index.html` → **Open with** → Choose your preferred browser

## Customization

### Edit Social Media Links

Open `index.html` and find the social media links (they appear twice - in the contact section and floating buttons):

**WhatsApp:**
```html
href="https://wa.me/15551234567"
```
Replace `15551234567` with your phone number in international format (no + or spaces)

For a pre-filled message:
```html
href="https://wa.me/15551234567?text=Hello%20I'm%20interested%20in%20booking"
```

**Instagram:**
```html
href="https://instagram.com/yourhandle"
```
Replace `yourhandle` with your Instagram username

**Facebook:**
```html
href="https://facebook.com/yourpage"
```
Replace `yourpage` with your Facebook page name

### Replace Photos

1. Navigate to `assets/photos/`
2. Replace the placeholder SVG files with your actual photos (JPG or PNG recommended)
3. Keep the same filenames (`photo1.svg`, `photo2.svg`, `photo3.svg`) 
   
   OR
   
   Update the `src` attributes in `index.html`:
   ```html
   <img src="assets/photos/your-photo-name.jpg" alt="Your description" class="img-fluid" />
   ```

### Change Slider Speed

Open `script.js` and modify the autoplay interval:
```javascript
const AUTOPLAY_MS = 4500; // Change to your preferred milliseconds
```

### Customize Colors & Styles

The page uses Bootstrap's default color scheme. To customize:

1. **Using Bootstrap classes:** Modify classes in `index.html` (e.g., `btn-primary`, `bg-dark`)
2. **Custom CSS:** Edit `styles.css` for slider and custom styling
3. **Bootstrap customization:** Add a custom Bootstrap theme or use Bootstrap's Sass variables

### Edit Text Content

All text content is in `index.html`:
- **Navbar brand:** Search for "Your Name Photography"
- **Tagline:** Search for "Capturing moments"
- **About section:** Located in `<section class="about">`
- **Slide captions:** In each `<div class="slide__caption">`

## File Structure

```
PhotoGraphy/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS (slider & overrides)
├── script.js           # Slider functionality
├── README.md           # This file
└── assets/
    └── photos/
        ├── photo1.svg  # Placeholder photo 1
        ├── photo2.svg  # Placeholder photo 2
        └── photo3.svg  # Placeholder photo 3
```

## Dependencies (CDN)

- Bootstrap 5.3.2 (CSS & JS)
- Bootstrap Icons 1.11.1

All dependencies are loaded via CDN - **no installation required**. The page works offline with cached CDN files.

## Browser Support

- Chrome, Edge, Firefox, Safari (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Next Steps (Suggested)

- Add a contact form with email integration
- Create a full portfolio/gallery page
- Add lightbox for full-screen image viewing
- Integrate Google Maps for location
- Add testimonials section
- Connect to a backend for booking system

## License

Free to use and adapt for personal or commercial projects.

---

**Need help?** The social links are placeholders - remember to update them with your real accounts!