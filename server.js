// server.js
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public')); // serve your index.html & assets from 'public' folder

io.on('connection', socket => {
    console.log('User connected:', socket.id);

    // Brush stroke
    socket.on('stroke', data => {
        socket.broadcast.emit('stroke', data);
    });

    // Fill region
    socket.on('fill', data => {
        socket.broadcast.emit('fill', data);
    });

    // Undo
    socket.on('undo', () => {
        socket.broadcast.emit('undo');
    });

    // Sheet change
    socket.on('sheetChange', sheet => {
        socket.broadcast.emit('sheetChange', sheet);
    });

    // Cursor move
    socket.on('cursorMove', data => {
        // Include socket id so clients know which cursor is which
        socket.broadcast.emit('cursorMove', { ...data, socketId: socket.id });
    });

    // User disconnect
    socket.on('disconnect', () => {
        socket.broadcast.emit('userDisconnected', socket.id);
        console.log('User disconnected:', socket.id);
    });
});

// Start server
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log(`Server running on port ${PORT}`));
