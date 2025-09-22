
//Node sever which will handle socket io connections
const io = require('socket.io')(8000, {
  cors: {
    origin: "http://127.0.0.1:5500",  // allow frontend (Live Server)
    methods: ["GET", "POST"]
  }
});

const users = {};
io.on('connection', socket=>{
    //If any new user joins, let other users connected to the server know!
    socket.on('new-user-joined', name =>{
        // console.log("New User", name);
        users[socket.id] = name;
        socket.broadcast.emit('user-joined', name);
    });

    //if some one sends a message , broadcast it to other people
    socket.on('send', message =>{
        socket.broadcast.emit('receive', {message:message, name:users[socket.id]});
    });
    //if some one leaves the chat , let others knows
    socket.on('disconnect', () => {
        const username = users[socket.id];
        if (username) {
            socket.broadcast.emit('left', username);
            delete users[socket.id];
        }
    });

})