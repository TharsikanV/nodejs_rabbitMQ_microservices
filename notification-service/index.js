// const express = require("express");
const amqp = require('amqplib')


// const app = express();
// const port = 3003; // A new port for the new service

// app.use(express.json());

let channel;

async function start() {
    try {
        const connection = await amqp.connect("amqp://rabbitmq_node");
        channel = await connection.createChannel();

        await channel.assertQueue("task_created");
        console.log("Connected to RabbitMQ");

        console.log("Notification Service is listening to messages");

        channel.consume("task_created",(msg)=>{
            const taskData = JSON.parse(msg.content.toString());
            console.log("Notification New Task: ",taskData.title);
            console.log("Notification New Task: ",taskData);
            channel.ack(msg);
        })
        
    } catch (error) {
        console.error("RabbitMQ connection Error: ", error.message);
    }
}


start();
// Start the server
// app.listen(port, () => {
//     console.log(`Node.js Notification Service app listening on port ${port}`);
//     // Start the RabbitMQ connection and consumer process
//     start();
// });
