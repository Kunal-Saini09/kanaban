import { useEffect, useMemo, useState } from "react";
import Column from "./Column.jsx";
import TaskForm from "./TaskForm.jsx";
import ProgressChart from "./ProgressChart.jsx";
import socket from "../socket.js";

const columns = [
    { id: "todo", title: "To Do" },
    { id: "inProgress", title: "In Progress" },
    { id: "done", title: "Done" }
];

export default function KanbanBoard() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        const handleSync = (serverTasks) => {
            setTasks(serverTasks);
            setLoading(false);
        };

        socket.on("sync:tasks", handleSync);
        socket.on("connect", () => setLoading(false));

        return () => {
            socket.off("sync:tasks", handleSync);
            socket.off("connect");
        };
    }, []);

    const tasksByColumn = useMemo(() => {
        return columns.reduce((acc, column) => {
            acc[column.id] = tasks.filter((task) => task.column === column.id);
            return acc;
        }, {});
    }, [tasks]);

    const handleCreate = (task) => {
        socket.emit("task:create", task);
    };

    const handleUpdate = (task) => {
        socket.emit("task:update", task);
        setEditingTask(null);
    };

    const handleMove = (id, column) => {
        socket.emit("task:move", { id, column });
    };

    const handleDelete = (id) => {
        socket.emit("task:delete", id);
    };

    if (loading) {
        return <div className="loading">Syncing board...</div>;
    }

    return (
        <div className="app-shell">
            <header className="header">
                <div className="top">
                    <h1>Realtime Kanban</h1>
                    <p>WebSocket-powered tasks with live updates.</p>
                </div>
                <TaskForm
                    key={editingTask?.id || "new"}
                    onSave={editingTask ? handleUpdate : handleCreate}
                    onCancel={() => setEditingTask(null)}
                    initialTask={editingTask}
                />
            </header>

            <section className="board-layout">
                <div className="board-columns">
                    {columns.map((column) => (
                        <Column
                            key={column.id}
                            column={column}
                            tasks={tasksByColumn[column.id] || []}
                            onMove={handleMove}
                            onDelete={handleDelete}
                            onEdit={setEditingTask}
                        />
                    ))}
                </div>

                <ProgressChart tasks={tasks} />
            </section>
        </div>
    );
}
