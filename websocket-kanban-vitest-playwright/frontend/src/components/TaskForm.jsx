import { useMemo, useState } from "react";
import Select from "react-select";

const priorityOptions = [
    { value: "Low", label: "Low" },
    { value: "Medium", label: "Medium" },
    { value: "High", label: "High" }
];

const categoryOptions = [
    { value: "Bug", label: "Bug" },
    { value: "Feature", label: "Feature" },
    { value: "Enhancement", label: "Enhancement" }
];

const emptyTask = {
    title: "",
    description: "",
    priority: "Medium",
    category: "Feature",
    column: "todo",
    attachments: []
};

export default function TaskForm({ onSave, onCancel, initialTask }) {
    const [task, setTask] = useState(initialTask || emptyTask);
    const [uploadError, setUploadError] = useState("");

    const priorityValue = useMemo(() => {
        return priorityOptions.find((option) => option.value === task.priority);
    }, [task.priority]);

    const categoryValue = useMemo(() => {
        return categoryOptions.find((option) => option.value === task.category);
    }, [task.category]);

    const handleFileChange = async (event) => {
        const files = Array.from(event.target.files || []);
        const supported = ["image/", "application/pdf"];
        const nextAttachments = [];

        setUploadError("");

        for (const file of files) {
            const isSupported = supported.some((type) => file.type.startsWith(type));
            if (!isSupported) {
                setUploadError("Only images or PDFs are supported.");
                continue;
            }

            if (file.type.startsWith("image/")) {
                const url = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                });
                nextAttachments.push({
                    name: file.name,
                    url,
                    type: file.type,
                    isImage: true
                });
            } else {
                nextAttachments.push({
                    name: file.name,
                    url: URL.createObjectURL(file),
                    type: file.type,
                    isImage: false
                });
            }
        }

        setTask((prev) => ({
            ...prev,
            attachments: [...prev.attachments, ...nextAttachments]
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!task.title.trim()) {
            return;
        }
        onSave({
            ...task,
            title: task.title.trim(),
            description: task.description.trim()
        });
        if (!initialTask) {
            setTask(emptyTask);
        }
    };

    return (
        <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-grid">
                <input
                    placeholder="Task title"
                    aria-label="Task title"
                    value={task.title}
                    onChange={(event) =>
                        setTask((prev) => ({ ...prev, title: event.target.value }))
                    }
                />
                <textarea
                    rows="3"
                    placeholder="Description"
                    aria-label="Description"
                    value={task.description}
                    onChange={(event) =>
                        setTask((prev) => ({
                            ...prev,
                            description: event.target.value
                        }))
                    }
                />
                <Select
                    value={priorityValue}
                    options={priorityOptions}
                    onChange={(option) =>
                        setTask((prev) => ({ ...prev, priority: option.value }))
                    }
                    placeholder="Priority"
                    inputId="priority-select"
                    aria-label="Priority"
                />
                <Select
                    value={categoryValue}
                    options={categoryOptions}
                    onChange={(option) =>
                        setTask((prev) => ({ ...prev, category: option.value }))
                    }
                    placeholder="Category"
                    inputId="category-select"
                    aria-label="Category"
                />
                <input
                    type="file"
                    multiple
                    accept="image/*,application/pdf"
                    aria-label="Attachments"
                    onChange={handleFileChange}
                />
                {uploadError && <small style={{ color: "#b91c1c" }}>{uploadError}</small>}
                <div className="attachments">
                    {task.attachments.map((file) => (
                        <div key={file.url} className="attachment">
                            {file.isImage ? "Image" : "PDF"} · {file.name}
                        </div>
                    ))}
                </div>
                <div className="task-actions">
                    <button className="button primary" type="submit">
                        {initialTask ? "Update" : "Create"}
                    </button>
                    {initialTask && (
                        <button
                            className="button ghost"
                            type="button"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
}
