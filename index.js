const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Oda listesi (opsiyonel, sadece örnek)
const avaiableRooms = [];

io.on('connection', (socket) => {
	
	console.log('Yeni bir kullanıcı bağlandı:', socket.id);
	
	socket.emit('connected', {
		socketId: socket.id,
		currentRooms: avaiableRooms
	});
	
	socket.on('join-room', (joingingOrCreatingRoomName) => {
		// Odaya katıl
		let existRoom = avaiableRooms.find(r => r.name === joingingOrCreatingRoomName);

		if (existRoom === null || existRoom === undefined) {
			// Oda yoksa oluştur
			const newRoom = {
				id: `room-${Date.now()}`,
				name: joingingOrCreatingRoomName,
				messages: []
			};
			avaiableRooms.push(newRoom);
			existRoom = newRoom;
		}
		socket.join(existRoom.id);

		console.log(`${socket.id} kullanıcısı ${existRoom.name} odasına katıldı.`);

		// io bütün socket bağlantılarına gönderir
		// socket ise sadece o anki bağlantıya gönderir
		io.to(existRoom.id).emit('user-joined', {
			joinedRoom: existRoom,
			joinedUserId: socket.id
		});

		io.emit("rooms-updated", avaiableRooms);
	});
	
	socket.on('leave-room', (room) => {
		io.to(room.id).emit('user-left', {
			leftRoom: room,
			leftUserId: socket.id
		});
		socket.leave(room.id);
	});

	socket.on('message', ({roomId, message, senderId}) => {
		// Mesajı odadaki herkese gönder
		io.to(roomId).emit('message', {
			message: message,
			senderId: socket.id // senderId ile aynı kişi zaten
		});
	});

//   socket.on('disconnect', () => {
//     console.log('Kullanıcı ayrıldı:', socket.id);

//     // Oda listesinden kullanıcıyı çıkar
//     for (let roomName in rooms) {
//       const index = rooms[roomName].indexOf(socket.id);
//       if (index > -1) {
//         rooms[roomName].splice(index, 1);
//         socket.to(roomName).emit('user-left', socket.id);
//         console.log(`${socket.id} kullanıcısı ${roomName} odasından ayrıldı.`);
//       }
//     }
//   });
	
 
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});


const PORT = process.env.PORT || 3005;
server.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} portunda çalışıyor...`);
});