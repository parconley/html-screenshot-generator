#!/usr/bin/env node
/**
 * HTML Screenshot Generator Template
 *
 * Customize this script for your specific screenshot generation needs.
 *
 * Usage: node generate-screenshots.js
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

// ============================================================================
// CONFIGURATION - Customize these for your project
// ============================================================================

const CONFIG = {
    // Input/output directories
    htmlDir: path.join(__dirname, '../html'),
    outputDir: path.join(__dirname, '../images'),

    // Dimensions for different image sizes (customize as needed)
    dimensions: {
        'default': { width: 1200, height: 800 },
        'story': { width: 1080, height: 1920 },
        'feed': { width: 1080, height: 1350 },
        'square': { width: 1080, height: 1080 },
        'twitter': { width: 1200, height: 675 }
    },

    // CSS selector for the element to screenshot
    screenshotSelector: '.screenshot-target',  // Change to your element class

    // Font loading wait time (milliseconds)
    fontLoadWait: 500,

    // Puppeteer launch options
    puppeteerOptions: {
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
};

// ============================================================================
// MAIN LOGIC
// ============================================================================

/**
 * Determine dimension from filename
 * Looks for patterns like: filename-story.html, filename-square.html
 */
function getDimensionFromFilename(filename) {
    for (const [key, dimensions] of Object.entries(CONFIG.dimensions)) {
        if (filename.includes(`-${key}.html`)) {
            return { name: key, ...dimensions };
        }
    }
    // Return default if no match
    return { name: 'default', ...CONFIG.dimensions.default };
}

/**
 * Generate screenshot for a single HTML file
 */
async function screenshotHtmlFile(page, htmlPath, outputPath, dimensions) {
    try {
        // Set viewport
        await page.setViewport({
            width: dimensions.width,
            height: dimensions.height
        });

        // Load HTML file
        await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

        // Wait for fonts to load
        await new Promise(resolve => setTimeout(resolve, CONFIG.fontLoadWait));

        // Screenshot the specified element
        const element = await page.$(CONFIG.screenshotSelector);

        if (element) {
            await element.screenshot({
                path: outputPath,
                omitBackground: false
            });
            return { success: true };
        } else {
            return {
                success: false,
                error: `Element ${CONFIG.screenshotSelector} not found`
            };
        }
    } catch (error) {
        return { success: false, error: error.message };
    }
}

/**
 * Main execution
 */
async function main() {
    console.log('🚀 HTML Screenshot Generator\n');
    console.log('=======================================\n');

    // Create output directory
    if (!fs.existsSync(CONFIG.outputDir)) {
        fs.mkdirSync(CONFIG.outputDir, { recursive: true });
    }

    // Get all HTML files
    if (!fs.existsSync(CONFIG.htmlDir)) {
        console.error(`❌ HTML directory not found: ${CONFIG.htmlDir}`);
        console.log('\nCreate this directory and add HTML files to generate screenshots.');
        process.exit(1);
    }

    const htmlFiles = fs.readdirSync(CONFIG.htmlDir)
        .filter(file => file.endsWith('.html'))
        .sort();

    if (htmlFiles.length === 0) {
        console.error(`❌ No HTML files found in ${CONFIG.htmlDir}`);
        process.exit(1);
    }

    console.log(`📝 Found ${htmlFiles.length} HTML file(s)\n`);

    // Launch browser
    console.log('🌐 Launching browser...\n');
    const browser = await puppeteer.launch(CONFIG.puppeteerOptions);
    const page = await browser.newPage();

    let successCount = 0;
    const total = htmlFiles.length;

    // Process each HTML file
    for (let i = 0; i < htmlFiles.length; i++) {
        const htmlFile = htmlFiles[i];
        const htmlPath = path.join(CONFIG.htmlDir, htmlFile);
        const dimension = getDimensionFromFilename(htmlFile);
        const outputFile = htmlFile.replace('.html', '.png');
        const outputPath = path.join(CONFIG.outputDir, outputFile);

        process.stdout.write(`📸 [${i + 1}/${total}] ${htmlFile}...`);

        const result = await screenshotHtmlFile(page, htmlPath, outputPath, dimension);

        if (result.success) {
            successCount++;
            console.log(` ✅ (${dimension.width}x${dimension.height})`);
        } else {
            console.log(` ❌ ${result.error}`);
        }
    }

    await browser.close();

    // Summary
    console.log(`\n🎉 Complete! Generated ${successCount}/${total} screenshot(s)`);
    console.log(`📁 Images saved to: ${CONFIG.outputDir}/\n`);
}

// Run
main().catch(error => {
    console.error('❌ Error:', error);
    process.exit(1);
});
