import http from 'node:http'
import express from 'express'
import { Server } from 'socket.io'
import allroutes from './src/routes/all.routes.js'

async function main(){

    const app=express();
    app.use('/',allroutes)


    const server=http.createServer(app)
    const io=new Server();

    io.on('connection',(socket)=>{
        const  userName= socket.handshake.query.name || "Anonoymous";
        console.log("a new socket is connected",userName)

        socket.userName=userName;

        socket.on('user:message',(data)=>{
            console.log(`message from ${socket.userName}:`,data)
            socket.broadcast.emit('server:message',{
                name:socket.userName,
                message:data.message
            })
        })

        socket.on('user:typing', (data) => {
            //console.log(`${socket.userName}is typing`,data)
            socket.broadcast.emit('server:typing',{name:socket.userName});
        });

        socket.on('user:stop_typing', () => {
            socket.broadcast.emit('server:stop_typing');
        });
    })
    io.attach(server);  

    server.listen(9001, ()=>{
        console.log("http server is running on port 9001")
    })

}
main()
