import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TaskForm from "../../components/TaskForm.jsx";

describe("TaskForm", () => {
    it("submits a new task with defaults", async () => {
        const onSave = vi.fn();
        const user = userEvent.setup();

        render(<TaskForm onSave={onSave} />);

        await user.type(screen.getByLabelText("Task title"), "New task");
        await user.type(screen.getByLabelText("Description"), "Details");
        await user.click(screen.getByRole("button", { name: /create/i }));

        expect(onSave).toHaveBeenCalledWith(
            expect.objectContaining({
                title: "New task",
                description: "Details",
                priority: "Medium",
                category: "Feature",
                column: "todo"
            })
        );
    });

    it("shows an error for unsupported files", async () => {
        const onSave = vi.fn();
        const user = userEvent.setup();

        render(<TaskForm onSave={onSave} />);

        const file = new File(["bad"], "bad.txt", { type: "text/plain" });
        const input = screen.getByLabelText("Attachments");
        await user.upload(input, file);

        expect(
            screen.getByText(/only images or pdfs are supported/i)
        ).toBeInTheDocument();
    });
});
