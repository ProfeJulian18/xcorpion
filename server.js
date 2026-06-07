const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

// Esto sirve el archivo index.html
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Esto es lo que mantiene la conexión viva
io.on('connection', (socket) => {
    console.log('Alguien se conectó');
    socket.on('mensaje-enviado', (datos) => {
        io.emit('mensaje-recibido', datos);
    });
});

// IMPORTANTE: Esta línea es la que enciende el servidor
http.listen(3000, () => {
    console.log('Servidor activo en http://localhost:3000');
});