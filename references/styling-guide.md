# Styling Guide

Reference guide for common styling patterns, color schemes, and layout techniques for HTML screenshots.

## Terminal Themes

### Solarized Light
Tan/cream background with muted gray text - excellent for readability.

```css
.terminal {
    background: #fdf6e3;  /* Solarized base3 */
    color: #657b83;       /* Solarized base00 */
    font-family: 'Ubuntu Mono', 'Courier New', monospace;
    font-size: 15px;
    line-height: 1.5;
    padding: 2px;
    white-space: pre-wrap;
    display: inline-block;
}
```

**Color palette:**
- Background: `#fdf6e3` (base3)
- Text: `#657b83` (base00)
- Prompt: `#586e75` (base01)
- Command: `#073642` (base02)

### Solarized Dark
Dark background with light text - popular for code displays.

```css
.terminal {
    background: #002b36;  /* Solarized base03 */
    color: #839496;       /* Solarized base0 */
    font-family: 'Ubuntu Mono', 'Courier New', monospace;
}
```

### Dracula
Purple/pink dark theme - vibrant and modern.

```css
.terminal {
    background: #282a36;
    color: #f8f8f2;
    font-family: 'Fira Code', 'Monaco', monospace;
}
```

**Color palette:**
- Background: `#282a36`
- Foreground: `#f8f8f2`
- Comment: `#6272a4`
- Cyan: `#8be9fd`
- Green: `#50fa7b`
- Orange: `#ffb86c`
- Pink: `#ff79c6`
- Purple: `#bd93f9`
- Red: `#ff5555`
- Yellow: `#f1fa8c`

### Nord
Cool blue/gray palette - calm and professional.

```css
.terminal {
    background: #2e3440;
    color: #d8dee9;
    font-family: 'JetBrains Mono', monospace;
}
```

### GitHub Light
Clean white background - great for documentation.

```css
.terminal {
    background: #ffffff;
    color: #24292f;
    font-family: 'SF Mono', 'Consolas', monospace;
    border: 1px solid #d0d7de;
}
```

## Marketing/Ad Layouts

### Social Media Post (Square - 1080x1080)

```css
.ad {
    width: 1080px;
    height: 1080px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 48px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    font-family: 'Inter', sans-serif;
    color: white;
    text-align: center;
}

.ad-headline {
    font-size: 56px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 24px;
}

.ad-body {
    font-size: 28px;
    line-height: 1.5;
    margin-bottom: 32px;
    opacity: 0.95;
}

.ad-cta {
    background: white;
    color: #667eea;
    font-size: 32px;
    font-weight: 700;
    padding: 20px 48px;
    border-radius: 12px;
}
```

### Instagram Story (1080x1920)

```css
.story {
    width: 1080px;
    height: 1920px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 80px 48px;
}
```

### Twitter Card (1200x675)

```css
.twitter-card {
    width: 1200px;
    height: 675px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 60px;
}
```

## Typography

### Recommended Fonts

**Monospace (Terminal/Code):**
- Ubuntu Mono - Clean, readable
- Fira Code - Ligatures support
- JetBrains Mono - Modern, clear
- SF Mono - Apple-like aesthetic
- Cascadia Code - Microsoft's coding font

**Sans-Serif (Marketing):**
- Inter - Versatile, professional
- Roboto - Google's standard
- Poppins - Geometric, friendly
- Montserrat - Bold, impactful
- Sora - Modern, rounded

**Serif (Formal/Editorial):**
- Merriweather - Readable, elegant
- Playfair Display - High contrast
- Lora - Balanced, calligraphic

### Font Loading (Google Fonts)

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Ubuntu+Mono&display=swap" rel="stylesheet">
```

## Layout Patterns

### Centered Content

```css
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}
```

### Tight Crop (Terminal Screenshots)

```css
body {
    background: #fdf6e3;
    margin: 0;
    padding: 0;
}

.terminal {
    display: inline-block;
    padding: 2px;  /* Minimal padding */
}
```

### Full Bleed (Ads/Graphics)

```css
.ad {
    width: 1080px;
    height: 1080px;
    margin: 0;
    padding: 48px;
    box-sizing: border-box;
}
```

## Gradient Backgrounds

### Linear Gradients

```css
/* Blue gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Warm sunset */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);

/* Ocean */
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);

/* Forest */
background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
```

### Radial Overlays

```css
.ad::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image:
        radial-gradient(circle at 20% 80%, rgba(0, 191, 166, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
    pointer-events: none;
}
```

## Shadows and Effects

### Subtle Shadow

```css
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
```

### Elevated Card

```css
box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
```

### Text Shadow

```css
text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
```

### Glow Effect

```css
box-shadow: 0 0 20px rgba(102, 126, 234, 0.6);
```

## Responsive Text Sizing

### Viewport-Based

```css
.headline {
    font-size: clamp(32px, 5vw, 72px);
}
```

### Fixed Sizes for Screenshots

```css
/* Square (1080px) */
.headline { font-size: 56px; }
.body { font-size: 28px; }

/* Story (1080px wide) */
.headline { font-size: 64px; }
.body { font-size: 32px; }
```

## HTML Entities

When including code or command output, escape special characters:

```javascript
function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
```

## Performance Tips

1. **Preload fonts**: Use `<link rel="preconnect">` for Google Fonts
2. **Inline critical CSS**: Put styles in `<style>` tags for faster rendering
3. **Minimize HTTP requests**: Use base64 for small images or inline SVGs
4. **Wait for fonts**: Add 500ms delay after page load for font rendering

## Accessibility

Even for screenshots, maintain good contrast:
- WCAG AA: 4.5:1 for normal text, 3:1 for large text
- WCAG AAA: 7:1 for normal text, 4.5:1 for large text

Use tools like [Contrast Checker](https://webaim.org/resources/contrastchecker/) to verify.
