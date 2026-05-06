const { Jimp } = require('jimp');
const { fileURLToPath } = require('url');
const { dirname, join, resolve } = require('path');

const compressFile = async (base64String, mimetype = Jimp.MIME_JPEG) => {
   try {
    const base64Data = base64String.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');

    const image = await Jimp.read(buffer);
    
    // Ensure we're working with a JPEG or PNG
    if (![Jimp.MIME_JPEG, Jimp.MIME_PNG].includes(mimetype)) {
      mimetype = Jimp.MIME_JPEG;
    }

    const compressedBuffer = await image
      .deflateLevel(9)             // Maximum compression for PNG
      .filterType(0) 
      .getBufferAsync(mimetype);

    return `data:${mimetype};base64,${compressedBuffer.toString('base64')}`;
  } catch (err) {
    console.error("Compression failed:", err);
    throw err;
  }
};

const generateDiskUploadsDir = () => {
  const __filename = fileURLToPath(__filename);
  const __dirname = dirname(__filename);
  const rootDir = resolve(__dirname);
  return join(rootDir, '../../uploads');
};

module.exports = { compressFile, generateDiskUploadsDir }