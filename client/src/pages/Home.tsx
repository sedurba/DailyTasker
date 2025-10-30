import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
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
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const createTaskMutation = useMutation({
    mutationFn: async (data: { title: string; priority: "high" | "medium" | "low" }) => {
      return apiRequest("POST", "/api/tasks", { title: data.title, priority: data.priority, completed: false });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Tarefa criada com sucesso!" });
    },
    onError: () => {
      toast({ title: "Erro ao criar tarefa", variant: "destructive" });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Task> }) => {
      return apiRequest("PUT", `/api/tasks/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Tarefa atualizada com sucesso!" });
    },
    onError: () => {
      toast({ title: "Erro ao atualizar tarefa", variant: "destructive" });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/tasks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Tarefa excluída com sucesso!" });
    },
    onError: () => {
      toast({ title: "Erro ao excluir tarefa", variant: "destructive" });
    },
  });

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
    createTaskMutation.mutate(data);
    setIsAddDialogOpen(false);
  };

  const openAddDialog = () => {
    setIsAddDialogOpen(true);
  };

  const handleToggleTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      updateTaskMutation.mutate({ id, data: { completed: !task.completed } });
    }
  };

  const handleEditTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task) setEditingTask(task);
  };

  const handleUpdateTask = (data: { title: string; priority: "high" | "medium" | "low" }) => {
    if (!editingTask) return;
    updateTaskMutation.mutate({ id: editingTask.id, data });
    setEditingTask(null);
  };

  const handleDeleteTask = (id: string) => {
    deleteTaskMutation.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header onAddTask={handleAddTask} activeTaskCount={0} onOpenAddDialog={openAddDialog} />
        <main className="container mx-auto px-4 py-6 max-w-4xl">
          <div className="flex items-center justify-center py-16">
            <p className="text-muted-foreground">Carregando...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onAddTask={handleAddTask} activeTaskCount={stats.active} onOpenAddDialog={openAddDialog} />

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
          <EmptyState onAddTask={openAddDialog} filter={activeFilter} />
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggleTask={handleToggleTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </main>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent data-testid="dialog-add-task-main">
          <DialogHeader>
            <DialogTitle>Adicionar Nova Tarefa</DialogTitle>
            <DialogDescription>
              Crie uma nova tarefa e organize seu dia.
            </DialogDescription>
          </DialogHeader>
          <TaskForm
            onSubmit={handleAddTask}
            onCancel={() => setIsAddDialogOpen(false)}
            submitLabel="Adicionar"
          />
        </DialogContent>
      </Dialog>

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
