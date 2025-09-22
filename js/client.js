const socket=io('http://localhost:8000');

//Get DOM elements in a JS variables
const form = document.getElementById('send-container');
const messageInput = document.getElementById('messageInp');
const messageContainer = document.querySelector('.container');

//function which will append event to the container
const append = (message ,position)=>{
    const messageElement = document.createElement('div');
    messageElement.innerText = message;
    messageElement.classList.add('message');
    messageElement.classList.add(position);
    messageContainer.append(messageElement);
}

//Ask new User for his name and let the sever khow
const name = prompt("Enter your name to join");
if(name!=null){
    socket.emit('new-user-joined', name);
}

//If a new User joins, receive his name from the server
socket.on('user-joined', name =>{
    append(`${name} joined the chat`, 'right')
});

// If the server sends a message, receive it
socket.on('receive', data =>{
    append(`${data.name}: ${data.message}`, 'left')
});

// If a user leaves the chat , append the info to the container
socket.on('left', name =>{
    append(`${name} left the chat`, 'left')
});

//If the form gets submitted , send server the message
form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const message = messageInput.value;
    append(`You: ${message}`, `right`);        
    socket.emit('send', message);          
    messageInput.value = '';                                        
});
