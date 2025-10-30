import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Sun, Moon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import TaskForm from "./TaskForm";

interface HeaderProps {
  onAddTask: (data: { title: string; priority: "high" | "medium" | "low" }) => void;
  activeTaskCount?: number;
}

export default function Header({ onAddTask, activeTaskCount = 0 }: HeaderProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const handleAddTask = (data: { title: string; priority: "high" | "medium" | "low" }) => {
    onAddTask(data);
    setIsDialogOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-semibold text-lg">A</span>
            </div>
            <h1 className="text-xl font-semibold" data-testid="text-app-title">
              Minhas Atividades
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {activeTaskCount > 0 && (
              <span className="text-sm text-muted-foreground hidden sm:block" data-testid="text-active-count">
                {activeTaskCount} {activeTaskCount === 1 ? "tarefa ativa" : "tarefas ativas"}
              </span>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button onClick={() => setIsDialogOpen(true)} data-testid="button-add-task">
              <Plus className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Nova Tarefa</span>
              <span className="sm:hidden">Nova</span>
            </Button>
          </div>
        </div>
      </header>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent data-testid="dialog-add-task">
          <DialogHeader>
            <DialogTitle>Adicionar Nova Tarefa</DialogTitle>
            <DialogDescription>
              Crie uma nova tarefa e organize seu dia.
            </DialogDescription>
          </DialogHeader>
          <TaskForm
            onSubmit={handleAddTask}
            onCancel={() => setIsDialogOpen(false)}
            submitLabel="Adicionar"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
