import { useDrag } from "react-dnd";

export default function TaskCard({ task, onDelete, onEdit }) {
    const [{ isDragging }, dragRef] = useDrag(() => ({
        type: "TASK",
        item: { id: task.id, column: task.column },
        collect: (monitor) => ({
            isDragging: monitor.isDragging()
        })
    }));

    return (
        <div
            ref={dragRef}
            className="task-card"
            data-testid={`task-${task.id}`}
            style={{ opacity: isDragging ? 0.5 : 1 }}
        >
            <h4>{task.title}</h4>
            {task.description && <p>{task.description}</p>}
            <div className="task-meta">
                <span>{task.priority}</span>
                <span>{task.category}</span>
            </div>
            {task.attachments?.length > 0 && (
                <div className="attachments">
                    {task.attachments.map((file) => (
                        <div className="attachment" key={file.url}>
                            {file.isImage ? (
                                <img
                                    src={file.url}
                                    alt={file.name}
                                    width="36"
                                    height="36"
                                    style={{ borderRadius: "6px", objectFit: "cover" }}
                                />
                            ) : (
                                <span>File</span>
                            )}
                            <span>{file.name}</span>
                        </div>
                    ))}
                </div>
            )}
            <div className="task-actions">
                <button className="button ghost" onClick={() => onEdit(task)}>
                    Edit
                </button>
                <button className="button danger" onClick={() => onDelete(task.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}
