import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi, beforeEach } from "vitest";
import KanbanBoard from "../../components/KanbanBoard.jsx";

const handlers = {};
const emit = vi.fn();

vi.mock("../../socket.js", () => ({
    default: {
        on: (event, handler) => {
            handlers[event] = handler;
        },
        off: (event) => {
            delete handlers[event];
        },
        emit
    }
}));

describe("KanbanBoard", () => {
    beforeEach(() => {
        emit.mockClear();
        Object.keys(handlers).forEach((key) => delete handlers[key]);
    });

    it("renders synced tasks", async () => {
        render(<KanbanBoard />);

        handlers["sync:tasks"]([
            {
                id: "1",
                title: "Task A",
                description: "One",
                priority: "Low",
                category: "Bug",
                column: "todo",
                attachments: []
            }
        ]);

        expect(await screen.findByText("Task A")).toBeInTheDocument();
    });

    it("emits delete events", async () => {
        const user = userEvent.setup();
        render(<KanbanBoard />);

        handlers["sync:tasks"]([
            {
                id: "1",
                title: "Task A",
                description: "One",
                priority: "Low",
                category: "Bug",
                column: "todo",
                attachments: []
            }
        ]);

        await user.click(await screen.findByRole("button", { name: /delete/i }));
        expect(emit).toHaveBeenCalledWith("task:delete", "1");
    });
});
