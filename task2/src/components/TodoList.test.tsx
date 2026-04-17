import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoList } from "./TodoList";

describe("TodoList Component", () => {
  // Тестируем начальный рендеринг [cite: 164]
  test("renders empty todo list", () => {
    render(<TodoList />);
    expect(screen.getByText("Todo List")).toBeInTheDocument();
    expect(screen.getByText("0 todos (0 completed)")).toBeInTheDocument();
  });

  // Тестируем добавление задачи [cite: 180]
  test("adds a new todo via button click", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    
    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    await user.type(input, "New todo item");
    await user.click(addButton);

    expect(screen.getByText("New todo item")).toBeInTheDocument();
    expect(input).toHaveValue("");
    expect(screen.getByText("1 todos (0 completed)")).toBeInTheDocument();
  });

  // Тестируем переключение статуса (Toggle) [cite: 215]
  test("toggles todo completion status", async () => {
    const initialTodos = [{ id: 1, text: "Test", completed: false }];
    render(<TodoList initialTodos={initialTodos} />);
    
    const checkbox = screen.getByTestId("todo-checkbox");
    await userEvent.click(checkbox);
    
    const todoItem = screen.getByTestId("todo-item");
    expect(todoItem).toHaveClass("completed");
    expect(screen.getByText("1 todos (1 completed)")).toBeInTheDocument();
  });

  // Тестируем удаление [cite: 228]
  test("deletes a todo", async () => {
    const initialTodos = [{ id: 1, text: "Delete me", completed: false }];
    render(<TodoList initialTodos={initialTodos} />);
    
    const deleteButton = screen.getByTestId("delete-button");
    await userEvent.click(deleteButton);
    
    expect(screen.queryByText("Delete me")).not.toBeInTheDocument();
    expect(screen.getByText("0 todos (0 completed)")).toBeInTheDocument();
  });
});