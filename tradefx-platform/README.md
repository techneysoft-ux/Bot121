# BOT121 - Professional Trading Platform

A professional, Binance-style trading platform built with React, Vite, and Tailwind CSS. Designed for high conversion with a serious fintech aesthetic.

## Design Philosophy

- **Binance-Inspired Structure**: Professional trading platform layout
- **Dark Theme**: #0B0E11 background with #1E2329 surfaces
- **Blue Accent**: #2563EB for trust and professionalism
- **No Playful Elements**: Serious, investor-ready design
- **High Performance**: Fast animations and smooth interactions

## Features

### Home Page
- Hero section with animated trading dashboard preview
- Live ticker bar with scrolling market data
- Animated counter statistics (Happy Clients, Orders, Profit)
- **Prime Projects Showcase** with filter tabs
- Features grid with hover effects
- Fully responsive design

### Projects Showcase (Prime Section)
- 7 professional projects displayed
- Filter by category: All, Trading, SaaS, Dashboard, Mobile App, Web3
- Hover effects with image zoom
- Tech stack badges
- Category tags
- Professional card design

### Other Pages
- About Us: Company information and value propositions
- Features: Platform capabilities with icons
- FAQ: Accordion-style questions and answers
- Contact: Form with contact information
- Login: Member ID authentication
- Register: Full registration form

## Tech Stack

- **React 18**: Modern UI library
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **React Router DOM**: Client-side routing

## Color Scheme

```css
Background: #0B0E11
Surface: #1E2329
Accent Blue: #2563EB
Text Primary: #F5F5F5
Text Secondary: #B7BDC6
Success: #0ECB81
Danger: #F6465D
```

## Getting Started

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
tradefx-platform/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Professional navigation
│   │   └── Footer.jsx          # Dark footer
│   ├── pages/
│   │   ├── Home.jsx            # Main landing page
│   │   ├── About.jsx           # About us page
│   │   ├── Features.jsx        # Platform features
│   │   ├── FAQ.jsx             # FAQ with accordion
│   │   ├── Contact.jsx         # Contact form
│   │   ├── Login.jsx           # Login page
│   │   └── Register.jsx        # Registration page
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/
│   └── projects/               # Project images folder
├── index.html
└── package.json
```

## Adding Project Images

To add images for the 7 projects:

1. Create folder: `public/projects/`
2. Add images with these names:
   - `cryptinum.jpg`
   - `trading-platform.jpg`
   - `forex-bot.jpg`
   - `gold-mining.jpg`
   - `crypto-card.jpg`
   - `crypto-bot.jpg`
   - `casino.jpg`

Images will automatically display in the projects section.

## Key Features

### Animations
- Fade-in effects
- Slide-up transitions
- Scale-in animations
- Hover lift effects
- Counter animations
- Ticker scroll
- Smooth transitions

### Responsive Design
- Mobile: Single column, optimized touch targets
- Tablet: 2-column layouts
- Desktop: 3-column grids, full features

### Professional Elements
- Dark theme for reduced eye strain
- High contrast for readability
- Clean typography
- Consistent spacing
- Professional color palette
- No emojis or playful elements

## Customization

### Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  dark: {
    bg: '#0B0E11',
    surface: '#1E2329',
  },
  accent: {
    blue: '#2563EB',
  },
}
```

### Animations

Defined in `tailwind.config.js` and `index.css`:
- fade-in
- slide-up
- scale-in
- pulse-glow
- ticker-scroll

## Performance

- Optimized build size
- Lazy loading ready
- Fast animations (CSS-based)
- Minimal JavaScript
- Production-ready

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2025 Bot121. All rights reserved.

## Support

For support, email support@bot121.com or visit the Contact page.
