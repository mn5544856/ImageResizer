const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputFolder = path.join(__dirname, 'input');
const outputFolder = path.join(__dirname, 'output');

// Ensure output folder exists
if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder);
}

// Resize all images in the input folder
fs.readdirSync(inputFolder).forEach(file => {
    const inputPath = path.join(inputFolder, file);
    const outputPath = path.join(outputFolder, file);

    sharp(inputPath)
        .resize(1800, 600) // Resize to 800x600
        .toFile(outputPath)
        .then(() => console.log(`${file} resized successfully!`))
        .catch(err => console.error(err));
});
