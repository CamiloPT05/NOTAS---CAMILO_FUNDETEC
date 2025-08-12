const express = require('express');
const bodyParser = require('body-parser');
const ytdl = require('ytdl-core');
const path = require('path');
const app = express();
const port = 3000;

// Servir archivos estáticos
app.use(express.static(path.join(__dirname)));
app.use(bodyParser.urlencoded({ extended: true }));

// Servir index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
}
);

// Manejar la descarga de vídeo
app.post('/descargar', async (req, res) => {
    try {
        const videoURL = req.body.url;

        if (!ytdl.validateURL(videoURL)) {
            return res.status(400).send('URL de YouTube no válida');
        }

        // Obtener información del video para establecer el nombre del archivo
        const info = await ytdl.getInfo(videoURL);
        const videoTitle = info.videoDetails.title.replace(/[^a-zA-Z0-9]/g, '_'); // Limpiar el título para el nombre del archivo

        res.header('Content-Disposition', `attachment; filename="${videoTitle}.mp4"`);
        ytdl(videoURL, { format: 'mp4', quality: 'highestvideo' }).pipe(res);
    } catch (error) {
        console.error('Error al descargar el video:', error);
        res.status(500).send('Error al procesar la solicitud');
    }
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});