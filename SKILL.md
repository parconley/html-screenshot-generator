---
name: html-screenshot-generator
description: This skill should be used when users want to generate PNG images from ideas by creating styled HTML and taking screenshots. It combines approaches from terminal screenshots and advertising/marketing visuals, supporting both code/terminal displays and polished graphic designs.
license: MIT
---

# HTML Screenshot Generator

Generate professional PNG images from ideas by creating HTML and automatically taking screenshots using Puppeteer.

## Purpose

This skill enables the creation of high-quality PNG images through an HTML-first workflow. It excels at generating:

1. **Terminal/Code Screenshots** - Styled command-line output with custom themes (solarized, dark mode, etc.)
2. **Marketing/Ad Graphics** - Polished visuals for social media, advertising, or presentations
3. **Documentation Images** - Screenshots for tutorials, guides, or technical documentation
4. **Custom Graphics** - Any visual content that can be expressed as HTML/CSS

## When to Use This Skill

Use this skill when the user requests:
- Converting text output (logs, terminal commands, code) into styled screenshots
- Creating marketing graphics or advertisements from specifications
- Generating multiple variations of similar images (different sizes, themes, content)
- Building repeatable image generation workflows
- Creating screenshots with specific styling requirements (fonts, colors, layouts)

## Core Workflow

### Step 1: Understand Requirements

Gather information about the desired images:
- **Content**: What text, data, or visual elements should appear?
- **Style**: Terminal theme, brand colors, fonts, background?
- **Dimensions**: Specific sizes needed (e.g., 1080x1080, 1920x1080)?
- **Quantity**: Single image or multiple variations?

### Step 2: Create HTML Templates

Generate HTML files with the required styling. Reference the styling guide in `references/styling-guide.md` for common patterns:

**Terminal Screenshots:**
```html
<!DOCTYPE html>
<html>
<head>
    <link href="https://fonts.googleapis.com/css2?family=Ubuntu+Mono&display=swap" rel="stylesheet">
    <style>
        body { background: #fdf6e3; margin: 0; padding: 0; }
        .terminal {
            background: #fdf6e3;
            color: #657b83;
            font-family: 'Ubuntu Mono', monospace;
            font-size: 15px;
            line-height: 1.5;
            padding: 2px;
            white-space: pre-wrap;
            display: inline-block;
        }
    </style>
</head>
<body>
    <div class="terminal">Command output here...</div>
</body>
</html>
```

**Marketing/Ad Graphics:**
```html
<!DOCTYPE html>
<html>
<head>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
    <style>
        .ad {
            width: 1080px;
            height: 1080px;
            background: linear-gradient(135deg, #1F7AE0 0%, #1663B9 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            font-family: 'Inter', sans-serif;
            color: white;
        }
    </style>
</head>
<body>
    <div class="ad">Ad content here...</div>
</body>
</html>
```

### Step 3: Create Screenshot Generator Script

Use the template from `scripts/generate-screenshots.js` as a starting point. Customize:
- Input/output directories
- Dimensions for different image sizes
- CSS selector for screenshot element
- File naming conventions

### Step 4: Generate Screenshots

Execute the generator script:
```bash
node generate-screenshots.js
```

The script will:
1. Load each HTML file
2. Wait for fonts and resources to load
3. Screenshot the specified element
4. Save as PNG with proper dimensions

### Step 5: Integrate with Project

Move generated PNGs to the appropriate location in the user's project (LaTeX directory, marketing assets folder, documentation, etc.).

## Key Techniques

### Tight Cropping
To make screenshots crop tightly to content:
- Use `display: inline-block` on the screenshot element
- Set minimal padding (2px recommended)
- Remove borders and shadows
- Use `omitBackground: false` in screenshot options

### Font Loading
Always wait for fonts to load:
```javascript
await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
await new Promise(resolve => setTimeout(resolve, 500)); // Wait for fonts
```

### Multiple Sizes
Generate multiple dimensions for different platforms:
```javascript
const DIMENSIONS = {
    'story': { width: 1080, height: 1920 },   // Instagram/FB Story
    'feed': { width: 1080, height: 1350 },     // Instagram Feed (4:5)
    'square': { width: 1080, height: 1080 },   // Square post
    'twitter': { width: 1200, height: 675 }    // Twitter card
};
```

### Color Themes

Reference `references/styling-guide.md` for pre-defined themes:
- Solarized (light/dark)
- Dracula
- Nord
- GitHub
- Custom brand colors

## Reusable Assets

### Scripts
- `scripts/generate-screenshots.js` - Main Puppeteer screenshot generator template

### References
- `references/styling-guide.md` - Color schemes, fonts, and layout patterns

### Assets
- `assets/example-terminal.html` - Terminal screenshot example
- `assets/example-ad.html` - Marketing graphic example

## Common Patterns

### Pattern 1: Terminal Output Conversion
1. User provides command-line output as text
2. Create HTML with monospace font and terminal theme
3. Generate PNG with tight cropping
4. Integrate into LaTeX document or documentation

### Pattern 2: Marketing Graphics
1. User provides ad specifications (headline, body, CTA, brand)
2. Create HTML with brand colors, fonts, and layout
3. Generate PNGs for multiple aspect ratios
4. Export for social media platforms

### Pattern 3: Batch Generation
1. Define data structure (array of content items)
2. Loop through items, generating HTML for each
3. Screenshot all variations in one script execution
4. Organize output by category/size

## Tips

- **Escape HTML entities**: Use `&lt;`, `&gt;`, `&amp;` for special characters in content
- **Web fonts**: Link Google Fonts or use system fonts for consistency
- **Headless rendering**: Puppeteer runs headless by default - no UI needed
- **File organization**: Keep HTML in `html/` and PNG in `images/` subdirectories
- **Version control**: Exclude `node_modules/` and add `.gitignore`
- **Iteration**: Test with one example before batch-generating many images

## Dependencies

Required for screenshot generation:
```bash
npm install puppeteer
```

Puppeteer automatically downloads Chromium for screenshot rendering.
