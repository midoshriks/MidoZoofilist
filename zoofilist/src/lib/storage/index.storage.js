const imagekitStorage = require('./imagekit.storage');
const config = require('config'); // config

class AssetStorageHandler {
    async getHandler() {
        const storageType = await this.getStorageType()

        if (storageType === 'imageKit') {
            return new imagekitStorage()
        }
    }

    async getStorageType() {
        const storageType = config.get('storage.type')
        return storageType
    }

    async upload(file, folder = null) {
        const handler = await this.getHandler()
        return handler.upload(file, folder)
    }

    async delete(path) {
        const handler = await this.getHandler()
        return handler.delete(path)
    }

    async serveFile(path, res) {
        const handler = await this.getHandler()
        return handler.sendToClient(path, res)
    }

    async getFileUrl(path) {
        const handler = await this.getHandler()
        return handler.getFileUrl(path)
    }
}

const storageHandler = new AssetStorageHandler();
Object.freeze(storageHandler);

module.exports = storageHandler;
