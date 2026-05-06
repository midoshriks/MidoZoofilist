const ImageKit = require("imagekit");
const { v4: uuidv4 } = require('uuid');
const config = require('config'); // config
const { compressFile } = require('./utils.storage.js');

class ImageKitStorage {
  async imagekit() {
    return new ImageKit({
      publicKey: config.get('imageKit.publicKey'),
      privateKey: config.get('imageKit.privateKey'),
      urlEndpoint: config.get('imageKit.urlEndpoint'),
    });
  }

  async upload(file, folder) {
    const imagekit = await this.imagekit();
    file.filename = `${uuidv4()}-${file.originalname}`;

    let buffer = file.buffer;
    try {
      // buffer = await compressFile(file.buffer, file.mimetype);
    } catch (err) {
      console.error('Compression failed:', err);
    }

    try {
      const result = await imagekit.upload({
        file: buffer,
        fileName: file.filename,
        folder: folder ?? config.get('imageKit.folder'), // optional
      });

      file.filename = result.url;
      return file;
    } catch (error) {
      console.error('ImageKit upload failed:', error);
      throw error;
    }
  }

  async delete(path) {
    const imagekit = await this.imagekit();
    const fileDetails = await this.getFileByUrl(`${path}`);    
    try {
      if (fileDetails && 'fileId' in fileDetails) {
        await imagekit.deleteFile(fileDetails.fileId);
      } else {
        throw new Error('File details do not contain a valid fileId');
      }
    } catch (error) {
      console.error('ImageKit delete failed:', error);
      throw error;
    }
  }

  async sendToClient(path, res) {
    const url = await this.getFileUrl(path);
    res.redirect(url);
  }

  async getFileUrl(path) {
    return `${path}`;
  }

  async getFileByUrl(imageUrl) {
    try {
      const url = new URL(imageUrl);
      const path = url.pathname.replace(/^\//, '');
      const fileName = path.split('/').pop();

      const imagekit = await this.imagekit();
      const result = await imagekit.listFiles({
        name: fileName,
      });

      const matchedFile = result.find(file => file.name === fileName);
      return matchedFile;
    } catch (error) {
      console.error('ImageKit file:', error);
      throw error;
    }
  }
}

module.exports = ImageKitStorage;
