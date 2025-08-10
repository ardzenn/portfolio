# Ardon Garcia Portfolio

A modern, interactive portfolio showcasing development projects with dedicated landing pages for VME Portal and BizCore.

## Features

- **Interactive Portfolio**: Horizontal scrolling showcase with lightbox gallery
- **VME Portal Landing**: Dedicated page for VME Portal project
- **BizCore Landing**: Full-featured landing page with modern design
- **Responsive Design**: Works on all devices
- **Fast Performance**: Optimized for speed and accessibility

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: CSS3 with custom properties
- **Routing**: Hash-based routing
- **Build Tool**: Vite
- **Deployment**: Static hosting ready

## Project Structure

```
ardon-portfolio/
├── public/
│   ├── screens/           # Project screenshots
│   ├── Resume_Ardon_Garcia.pdf
│   └── favicon.png
├── src/
│   ├── Portfolio.jsx      # Main portfolio component
│   ├── VMEPage.jsx       # VME Portal landing page
│   ├── BizCorePage.jsx   # BizCore landing page
│   ├── main.jsx          # App entry point with routing
│   ├── index.css         # Global styles
│   ├── scroll.css        # Portfolio scroll styles
│   └── bizcore.css       # BizCore landing page styles
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ardon-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Navigation

- **Portfolio**: Main page (`/` or `#`)
- **VME Portal**: Click the VME Portal image or navigate to `#vme`
- **BizCore**: Click the BizCore image or navigate to `#bizcore`

## Building for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized static files.

## Deployment

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist/` folder to Netlify
3. Or connect your Git repository for automatic deployments

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### GitHub Pages

1. Build the project: `npm run build`
2. Push the `dist/` contents to your `gh-pages` branch
3. Enable GitHub Pages in repository settings

### Manual Hosting

Upload the contents of the `dist/` folder to any static hosting service:
- AWS S3 + CloudFront
- Firebase Hosting
- Surge.sh
- Any web server

## Customization

### Portfolio Content

Edit the `CASES` array in `src/Portfolio.jsx`:

```javascript
const CASES = [
  { 
    id: "project-id", 
    title: "Project Name", 
    brand: "Client/Company",
    tags: ["Tech", "Stack", "Used"],
    blurb: "Project description...",
    media: ["/screens/project-1.jpg", "/screens/project-2.jpg"] 
  }
];
```

### BizCore Landing Page

Edit constants in `src/BizCorePage.jsx`:

- `COPY`: Headlines, descriptions, meta tags
- `FEATURES`: Feature cards
- `PRICING`: Pricing plans
- `TESTIMONIALS`: Customer quotes
- `FAQ_ITEMS`: Frequently asked questions

### Styling

- **Portfolio**: `src/index.css` and `src/scroll.css`
- **BizCore**: `src/bizcore.css` with CSS custom properties for easy theming

### Brand Colors (BizCore)

```css
:root {
  --bc-navy: #0E1A2B;
  --bc-teal: #19D3C5;
  --bc-charcoal: #1C2738;
  --bc-gray: #8A94A6;
  --bc-white: #FFFFFF;
}
```

## Performance

- Lighthouse scores: 95+ (Performance/Best Practices/SEO)
- Lazy loading images
- Optimized fonts and assets
- Minimal JavaScript bundle

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

© 2025 Ardon Garcia. All rights reserved.

## Contact

- Email: ardongadgarcia@gmail.com
- Portfolio: [Your deployed URL]

---

Built with ❤️ using React + Vite
