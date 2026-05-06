    const QRCode = require("qrcode");
    const { Jimp } = require("jimp");
    const path = require("path");
    const fs = require("fs");

    async function generateQRCodeWithLogo() {
    try {
        const qrLink = "https://zoofilist.com/download/app";
        const logoPath = path.join(__dirname, "logo.png");
        const outputPath = path.join(__dirname, "qr-with-logo.png");

        // نتأكد إن اللوجو موجود
        if (!fs.existsSync(logoPath)) {
        throw new Error(`Logo file not found: ${logoPath}`);
        }

        const qrBuffer = await QRCode.toBuffer(qrLink, {
        errorCorrectionLevel: "H",
        type: "png",
        width: 800,
        margin: 2,
        color: {
            dark: "#000000",
            light: "#FFFFFFFF",
        },
        });

        const qrImage = await Jimp.read(qrBuffer);

        // اقرأ اللوجو كـ Buffer
        const logoBuffer = fs.readFileSync(logoPath);
        const logo = await Jimp.read(logoBuffer);

        const qrSize = qrImage.bitmap.width;
        const logoSize = Math.floor(qrSize * 0.2);

        logo.resize({ w: logoSize, h: logoSize });

        const padding = 20;
        const bgSize = logoSize + padding * 2;

        const logoBg = new Jimp({
        width: bgSize,
        height: bgSize,
        color: "#FFFFFFFF",
        });

        logoBg.composite(logo, padding, padding);

        const x = Math.floor((qrImage.bitmap.width - bgSize) / 2);
        const y = Math.floor((qrImage.bitmap.height - bgSize) / 2);

        qrImage.composite(logoBg, x, y);

        await qrImage.write(outputPath);

        return outputPath;

    } catch (error) {
        console.error("Error generating QR Code:", error);
        throw error;
    }
    }

    module.exports = { generateQRCodeWithLogo };