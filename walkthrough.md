# Portfolio Website — Walkthrough (Team Edition)

## What Was Built

We created a gaming-inspired, responsive team portfolio portal for **Maher Digital Solutions** that integrates four individual portfolios using a high-fidelity **Character Selection Screen**!

### Files Created & Modified

| File | Purpose |
|------|---------|
| [index.html](file:///D:/Maher-Lab/portfolio/index.html) | The Team Portal page showcasing all 4 developers with a "Character Select" GUI. |
| [portal.css](file:///D:/Maher-Lab/portfolio/portal.css) | Custom sci-fi HUD theme, scanning lines, glassmorphic layout, and theme variables. |
| [portal.js](file:///D:/Maher-Lab/portfolio/portal.js) | Handles interactive selections, dynamic statistics loading, and browser-synthesized audio effects. |
| [maher.html](file:///D:/Maher-Lab/portfolio/maher.html) | Complete portfolio of **Maher Gomaa Ismaeel** (Lead AI & Software Engineer) with cyan/purple colors. |
| [robair.html](file:///D:/Maher-Lab/portfolio/robair.html) | Complete portfolio of **Robair Nashaat** (Windows & Full-Stack Developer) with orange/red colors. |
| [norhan.html](file:///D:/Maher-Lab/portfolio/norhan.html) | Complete portfolio of **Norhan Sameer** (Systems & Compiler Engineer) with emerald green colors. |
| [peter.html](file:///D:/Maher-Lab/portfolio/peter.html) | Complete portfolio of **Peter Adel** (Frontend & Mobile Engineer) with gold/amber colors. |
| [script.js](file:///D:/Maher-Lab/portfolio/script.js) | Updated typing animations to support custom data attributes, and dynamic particle recoloring. |
| [style.css](file:///D:/Maher-Lab/portfolio/style.css) | Added theme styling overrides for specific developer pages. |

---

## Key Features

1. **Character Selection Grid**:
   - Selector cards highlighting developers with custom avatars, specialty icons, and expertise tags.
   - Dynamic update of portrait, bio, special moves, stats, and top projects on selector click.

2. **Real-time Stat Bar Loading**:
   - Animating progress bars scaling up on load/character-swap (C#/.NET, Systems Programming, AI/ML, etc.).

3. **Web Audio Synthesizer**:
   - Synthesizes gaming-style hover blips, selection chimes, and deep transition sweeps using standard browser Web Audio oscillators (no audio file dependencies, zero loading lag).
   - Dynamic mute/unmute control.

4. **Synchronized Theme Recoloring**:
   - Fuses theme class overrides onto the page background particle canvas, automatically changing the particles' network colors to match the developer's theme (Maher: Cyan/Purple, Robair: Orange/Red, Norhan: Emerald Green).

5. **Individual Deep Dives**:
   - Each developer page is a complete, custom portfolio showing their respective work timeline, specialized filters, and contact points, with nav links referencing the main portal.
