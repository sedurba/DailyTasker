import { Button } from "@/components/ui/button";
import { CheckCircle2, Plus } from "lucide-react";

interface EmptyStateProps {
  onAddTask: () => void;
  filter?: "all" | "active" | "completed";
}

export default function EmptyState({ onAddTask, filter = "all" }: EmptyStateProps) {
  const messages = {
    all: {
      title: "Nenhuma tarefa criada",
      description: "Comece adicionando sua primeira tarefa!",
    },
    active: {
      title: "Nenhuma tarefa ativa",
      description: "Todas as suas tarefas foram concluídas!",
    },
    completed: {
      title: "Nenhuma tarefa concluída",
      description: "Complete algumas tarefas para vê-las aqui.",
    },
  };

  const message = messages[filter];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4" data-testid="empty-state">
      <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <CheckCircle2 className="h-10 w-10 text-primary" />
      </div>
      <h3 className="text-xl font-semibold mb-2" data-testid="text-empty-title">
        {message.title}
      </h3>
      <p className="text-muted-foreground mb-6 text-center" data-testid="text-empty-description">
        {message.description}
      </p>
      {filter === "all" && (
        <Button onClick={onAddTask} data-testid="button-add-first-task">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Primeira Tarefa
        </Button>
      )}
    </div>
  );
}
