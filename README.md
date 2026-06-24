# Responsive Frontend Interface — Project Documentation

## 📁 Folder Structure

```
project1/
├── index.html          ← Main HTML file (single page)
├── css/
│   └── style.css       ← All styles (CSS variables, Grid, Flexbox, animations)
├── js/
│   └── script.js       ← All interactivity (nav, dark mode, form, scroll)
├── assets/
│   └── hero-bg.png     ← Hero section background image
└── README.md           ← This file
```

---

## 🎨 Design System

| Token | Value | Use |
|-------|-------|-----|
| `--clr-mocha` | `#A68A6E` | Primary accent, CTAs, active states |
| `--clr-blue` | `#AADAE0` | Secondary accent, subtle highlights |
| `--clr-grey` | `#F2F0EA` | Page background (light mode) |
| `--ff-heading` | Inter | Headings, nav labels, buttons |
| `--ff-body` | Open Sans | Paragraphs, form labels |

---

## 🧩 Page Sections

| # | Section | Key Feature |
|---|---------|-------------|
| 1 | **Header** | Fixed nav, dark-mode toggle, hamburger menu |
| 2 | **Hero** | Animated badge, stats counter, floating cards |
| 3 | **Features** | 3 cards with 3D tilt hover effect |
| 4 | **Services** | 6-card grid with icon + description layout |
| 5 | **Testimonials** | 3 review cards with star ratings |
| 6 | **Contact** | Validated form with real-time error feedback |
| 7 | **Footer** | Social links, quick nav, dynamic copyright year |

---

## ⚙️ JavaScript Features

| Module | Description |
|--------|-------------|
| Mobile Nav | Toggle with ARIA, focus trap, Escape key close |
| Dark Mode | System preference detection + localStorage persistence |
| Scroll Effects | Header shadow, active nav highlight, scroll-to-top |
| Smooth Scroll | Offset-compensated for fixed header |
| Form Validation | Real-time, blur + submit, ARIA live regions |
| Counter Animation | Intersection Observer, ease-out cubic easing |
| Tilt Effect | Mouse-tracked 3D CSS perspective on feature cards |

---

## 📐 Responsive Breakpoints

| Breakpoint | Width | Layout Change |
|------------|-------|---------------|
| Mobile (default) | < 768px | Single column, hamburger nav |
| Tablet | ≥ 768px | 2-column grids, desktop nav shows |
| Desktop | ≥ 1024px | 3-column grids, hero split layout |

---

## ♿ Accessibility Checklist

- ✅ Single `<h1>` per page
- ✅ Proper heading hierarchy (h1 → h2 → h3)
- ✅ All images have descriptive `alt` text
- ✅ ARIA `role`, `aria-label`, `aria-expanded`, `aria-live` throughout
- ✅ Skip-to-content link for keyboard users
- ✅ Focus-visible outlines on all interactive elements
- ✅ `prefers-reduced-motion` media query respected
- ✅ Colour contrast meets WCAG AA minimum

---

## 🚀 How to Run

Simply open `index.html` in any modern browser — no build tool or server required.

For a local dev server (optional):
```bash
# Using Python
python -m http.server 3000

# Using Node.js npx
npx serve .
```

Then open `http://localhost:3000`.

---

## 🏎️ Performance Notes

- Google Fonts loaded with `display=swap` to prevent layout shift
- Images use `loading="eager"` (hero) / `loading="lazy"` (below fold)
- Scroll handlers throttled with `requestAnimationFrame`
- Intersection Observer used instead of scroll events for reveal animations
- CSS animations respect `prefers-reduced-motion`
