import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2 } from "lucide-react";

export type Priority = "high" | "medium" | "low";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
}

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onEditTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const priorityConfig = {
  high: { label: "Alta", className: "bg-destructive text-destructive-foreground" },
  medium: { label: "Média", className: "bg-yellow-500 text-white dark:bg-yellow-600" },
  low: { label: "Baixa", className: "bg-primary text-primary-foreground" },
};

export default function TaskList({ tasks, onToggleTask, onEditTask, onDeleteTask }: TaskListProps) {
  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`group flex items-start gap-3 p-4 rounded-md border bg-card hover-elevate active-elevate-2 transition-all ${
            task.priority === "high" ? "border-l-4 border-l-destructive" : ""
          }`}
          data-testid={`task-item-${task.id}`}
        >
          <Checkbox
            checked={task.completed}
            onCheckedChange={() => onToggleTask(task.id)}
            className="mt-1"
            data-testid={`checkbox-task-${task.id}`}
          />
          
          <div className="flex-1 min-w-0">
            <p
              className={`text-base font-normal ${
                task.completed ? "line-through opacity-60" : ""
              }`}
              data-testid={`text-task-title-${task.id}`}
            >
              {task.title}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Badge
                className={priorityConfig[task.priority].className}
                data-testid={`badge-priority-${task.id}`}
              >
                {priorityConfig[task.priority].label}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onEditTask(task.id)}
              data-testid={`button-edit-${task.id}`}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onDeleteTask(task.id)}
              data-testid={`button-delete-${task.id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
