const puppeteer = require('puppeteer');
const path = require('path');

async function generatePDF() {
  try {
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Set viewport to match the A4 design
    await page.setViewport({
      width: 1100,
      height: 1427,
      deviceScaleFactor: 1
    });

    // Navigate to the HTML file
    const htmlPath = `file://${path.join(__dirname, 'Yulia & Wayne CV.html')}`;
    await page.goto(htmlPath, {
      waitUntil: 'networkidle0',
      timeout: 30000
    });

    // Hide the viewer chrome (top UI)
    await page.evaluate(() => {
      const chrome = document.querySelector('.viewer-chrome');
      const tweaksRoot = document.getElementById('tweaks-root');
      if (chrome) chrome.style.display = 'none';
      if (tweaksRoot) tweaksRoot.style.display = 'none';
    });

    // Generate PDF
    const pdfPath = path.join(__dirname, 'Yulia-Wayne-CV.pdf');
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      margin: 0,
      printBackground: true,
      scale: 1
    });

    console.log(`✓ PDF generated: ${pdfPath}`);
    await browser.close();

  } catch (error) {
    console.error('Error generating PDF:', error);
    process.exit(1);
  }
}

generatePDF();
