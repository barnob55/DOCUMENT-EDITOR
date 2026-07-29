const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: 'http://localhost:3000', methods: ['GET', 'POST'] }
});

// In-memory document storage (no MongoDB needed to test!)
const documents = {};

io.on('connection', (socket) => {
    socket.on('get-document', (documentId) => {
        if (!documents[documentId]) {
            documents[documentId] = "";
        }
        
        socket.join(documentId);
        // Send initial document content back to React client
        socket.emit('load-document', documents[documentId]);

        // Listen for live updates from client
        socket.on('send-changes', (delta) => {
            socket.to(documentId).emit('receive-changes', delta);
        });

        // Save changes in memory
        socket.on('save-document', (data) => {
            documents[documentId] = data;
        });
    });
});

server.listen(5000, () => console.log('Server running on http://localhost:5000'));