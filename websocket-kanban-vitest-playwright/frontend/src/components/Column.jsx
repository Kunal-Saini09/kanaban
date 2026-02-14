import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard.jsx";

export default function Column({ column, tasks, onMove, onDelete, onEdit }) {
    const [{ isOver }, dropRef] = useDrop(() => ({
        accept: "TASK",
        drop: (item) => {
            if (item.column !== column.id) {
                onMove(item.id, column.id);
            }
        },
        collect: (monitor) => ({
            isOver: monitor.isOver()
        })
    }));

    return (
        <div
            ref={dropRef}
            className="column"
            data-testid={`column-${column.id}`}
            style={{ outline: isOver ? "2px dashed #2e5ae8" : "none" }}
        >
            <h3>
                {column.title}
                <span>{tasks.length}</span>
            </h3>
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
}
