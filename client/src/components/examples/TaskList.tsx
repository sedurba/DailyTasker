import TaskList, { type Task } from "../TaskList";

const mockTasks: Task[] = [
  { id: "1", title: "Estudar React", completed: false, priority: "high" },
  { id: "2", title: "Fazer exercícios físicos", completed: true, priority: "medium" },
  { id: "3", title: "Ler um livro", completed: false, priority: "low" },
];

export default function TaskListExample() {
  return (
    <TaskList
      tasks={mockTasks}
      onToggleTask={(id) => console.log("Toggle task:", id)}
      onEditTask={(id) => console.log("Edit task:", id)}
      onDeleteTask={(id) => console.log("Delete task:", id)}
    />
  );
}
