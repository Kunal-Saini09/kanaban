const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

let tasks = [];

io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    // Send all tasks to new client
    socket.emit("sync:tasks", tasks);

    socket.on("task:create", (task) => {
        const newTask = { ...task, id: uuidv4() };
        tasks.push(newTask);
        io.emit("sync:tasks", tasks);
    });

    socket.on("task:update", (updatedTask) => {
        tasks = tasks.map((t) =>
            t.id === updatedTask.id ? updatedTask : t
        );
        io.emit("sync:tasks", tasks);
    });

    socket.on("task:move", ({ id, column }) => {
        tasks = tasks.map((t) =>
            t.id === id ? { ...t, column } : t
        );
        io.emit("sync:tasks", tasks);
    });

    socket.on("task:delete", (id) => {
        tasks = tasks.filter((t) => t.id !== id);
        io.emit("sync:tasks", tasks);
    });

    socket.on("disconnect", () => {
        console.log("Client disconnected");
    });
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});
