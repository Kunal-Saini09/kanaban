import { expect, test } from "@playwright/test";

test("user can create, move, and delete a task", async ({ page }) => {
    await page.goto("/");

    await page.getByLabel("Task title").fill("Task A");
    await page.getByLabel("Description").fill("Details");
    await page.getByRole("button", { name: /create/i }).click();

    const taskCard = page.locator("[data-testid^='task-']").first();
    await expect(taskCard).toContainText("Task A");

    await taskCard.dragTo(page.getByTestId("column-done"));

    await expect(
        page.getByTestId("column-done").locator("[data-testid^='task-']")
    ).toHaveCount(1);

    await page.getByRole("button", { name: /delete/i }).click();
    await expect(page.locator("[data-testid^='task-']")).toHaveCount(0);
});

test("dropdowns, file upload, and graph update", async ({ page }) => {
    await page.goto("/");

    await page.getByLabel("Task title").fill("Task B");
    await page.getByText("Priority").click();
    await page.getByText("High").click();
    await page.getByText("Category").click();
    await page.getByText("Enhancement").click();

    const invalidFile = {
        name: "bad.txt",
        mimeType: "text/plain",
        buffer: Buffer.from("bad")
    };
    await page.setInputFiles("input[aria-label='Attachments']", invalidFile);
    await expect(page.getByText(/only images or pdfs are supported/i)).toBeVisible();

    const validFile = {
        name: "mock.png",
        mimeType: "image/png",
        buffer: Buffer.from([137, 80, 78, 71])
    };
    await page.setInputFiles("input[aria-label='Attachments']", validFile);

    await page.getByRole("button", { name: /create/i }).click();

    await expect(page.getByText(/% of tasks complete/i)).toBeVisible();
});
