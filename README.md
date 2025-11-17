# HTML Screenshot Generator Skill

A Claude Code skill for generating professional PNG images from ideas by creating styled HTML and automatically taking screenshots.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create HTML files** in the `html/` directory (use examples from `assets/` as templates)

3. **Generate screenshots:**
   ```bash
   npm run generate
   ```

4. Find your PNGs in the `images/` directory!

## What This Skill Does

This skill helps you:
- Convert terminal/code output into styled screenshots
- Create marketing graphics and social media posts
- Generate documentation images
- Build repeatable image generation workflows

## Structure

```
html-screenshot-generator/
├── SKILL.md                          # Main skill documentation
├── scripts/
│   └── generate-screenshots.js       # Screenshot generator template
├── references/
│   └── styling-guide.md              # Color schemes, fonts, layouts
├── assets/
│   ├── example-terminal.html         # Terminal screenshot example
│   └── example-ad-square.html        # Marketing ad example
└── package.json                      # Dependencies
```

## Usage Examples

### Example 1: Terminal Screenshots

**Input HTML** (`html/my-terminal.html`):
```html
<div class="screenshot-target">
user@host:~$ npm install
added 98 packages in 2.5s
</div>
```

**Output**: `images/my-terminal.png` with solarized terminal styling

### Example 2: Marketing Graphics

**Input HTML** (`html/my-ad-square.html`):
```html
<div class="screenshot-target">
    <h1>Special Offer!</h1>
    <p>Get 50% off today</p>
    <button>Shop Now</button>
</div>
```

**Output**: `images/my-ad-square.png` (1080x1080) for Instagram

## Customization

Edit `scripts/generate-screenshots.js` to customize:
- Input/output directories
- Image dimensions
- CSS selector for screenshots
- Font loading wait time

See `references/styling-guide.md` for:
- Terminal themes (Solarized, Dracula, Nord, etc.)
- Marketing layouts
- Typography recommendations
- Color palettes

## Learn More

- Read `SKILL.md` for complete documentation
- Check `assets/` for example templates
- Review `references/styling-guide.md` for styling patterns

## License

MIT
