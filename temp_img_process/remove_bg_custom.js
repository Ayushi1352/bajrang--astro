const { Jimp } = require("jimp");
const path = require("path");

async function removeWhiteBg(inputPath, outputPath) {
  try {
    const image = await Jimp.read(inputPath);
    
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // If color is close to white, make transparent
      if (r > 235 && g > 235 && b > 235) {
        this.bitmap.data[idx + 3] = 0; // Alpha channel to 0
      }
    });
    
    await image.write(outputPath);
    console.log(`Saved background-removed image to ${outputPath}`);
  } catch (err) {
    console.error("Error processing image:", err);
  }
}

async function main() {
  const img1Input = "C:\\Users\\aayus\\.gemini\\antigravity-ide\\brain\\35a069cb-ec56-4800-bcb8-1915df13afdb\\kundli_box_isolated_1784892427763.png";
  const img1Output = "C:\\Users\\aayus\\OneDrive\\javascript\\Desktop\\baba-ratan\\Baba-ratan\\public\\kundli_box_transparent.png";

  const img2Input = "C:\\Users\\aayus\\.gemini\\antigravity-ide\\brain\\35a069cb-ec56-4800-bcb8-1915df13afdb\\kalash_isolated_1784892451878.png";
  const img2Output = "C:\\Users\\aayus\\OneDrive\\javascript\\Desktop\\baba-ratan\\Baba-ratan\\public\\kalash_transparent.png";

  await removeWhiteBg(img1Input, img1Output);
  await removeWhiteBg(img2Input, img2Output);
}

main();
