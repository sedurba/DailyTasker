import { useState } from "react";
import Header from "@/components/Header";
import FilterTabs, { type FilterType } from "@/components/FilterTabs";
import TaskList, { type Task } from "@/components/TaskList";
import EmptyState from "@/components/EmptyState";
import StatsCard from "@/components/StatsCard";
import { CheckCircle2, ListTodo, TrendingUp, Target } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import TaskForm from "@/components/TaskForm";

export default function Home() {
  //todo: remove mock functionality
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Revisar projeto de React", completed: false, priority: "high" },
    { id: "2", title: "Fazer compras no mercado", completed: false, priority: "medium" },
    { id: "3", title: "Estudar TypeScript", completed: true, priority: "high" },
    { id: "4", title: "Ligar para o dentista", completed: false, priority: "low" },
    { id: "5", title: "Preparar apresentação", completed: true, priority: "medium" },
  ]);

  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "active") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    active: tasks.filter((t) => !t.completed).length,
    completionRate: tasks.length > 0 ? Math.round((tasks.filter((t) => t.completed).length / tasks.length) * 100) : 0,
  };

  const handleAddTask = (data: { title: string; priority: "high" | "medium" | "low" }) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: data.title,
      priority: data.priority,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const handleEditTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task) setEditingTask(task);
  };

  const handleUpdateTask = (data: { title: string; priority: "high" | "medium" | "low" }) => {
    if (!editingTask) return;
    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id ? { ...task, title: data.title, priority: data.priority } : task
      )
    );
    setEditingTask(null);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onAddTask={handleAddTask} activeTaskCount={stats.active} />

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatsCard title="Total de Tarefas" value={stats.total} icon={ListTodo} />
          <StatsCard title="Concluídas" value={stats.completed} icon={CheckCircle2} />
          <StatsCard title="Ativas" value={stats.active} icon={Target} />
          <StatsCard
            title="Taxa de Conclusão"
            value={`${stats.completionRate}%`}
            icon={TrendingUp}
          />
        </div>

        <div className="mb-6">
          <FilterTabs
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            counts={{
              all: tasks.length,
              active: stats.active,
              completed: stats.completed,
            }}
          />
        </div>

        {filteredTasks.length === 0 ? (
          <EmptyState onAddTask={() => {}} filter={activeFilter} />
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggleTask={handleToggleTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </main>

      <Dialog open={!!editingTask} onOpenChange={() => setEditingTask(null)}>
        <DialogContent data-testid="dialog-edit-task">
          <DialogHeader>
            <DialogTitle>Editar Tarefa</DialogTitle>
            <DialogDescription>Faça alterações na sua tarefa.</DialogDescription>
          </DialogHeader>
          {editingTask && (
            <TaskForm
              onSubmit={handleUpdateTask}
              onCancel={() => setEditingTask(null)}
              defaultValues={{
                title: editingTask.title,
                priority: editingTask.priority,
              }}
              submitLabel="Salvar"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
