import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Priority } from "./TaskList";

const formSchema = z.object({
  title: z.string().min(1, "O título é obrigatório"),
  priority: z.enum(["high", "medium", "low"]),
});

type FormValues = z.infer<typeof formSchema>;

interface TaskFormProps {
  onSubmit: (data: FormValues) => void;
  onCancel?: () => void;
  defaultValues?: Partial<FormValues>;
  submitLabel?: string;
}

export default function TaskForm({
  onSubmit,
  onCancel,
  defaultValues,
  submitLabel = "Adicionar Tarefa",
}: TaskFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: defaultValues?.title || "",
      priority: defaultValues?.priority || "medium",
    },
  });

  const handleSubmit = (data: FormValues) => {
    onSubmit(data);
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Título da Tarefa</FormLabel>
              <FormControl>
                <Input
                  placeholder="O que você precisa fazer?"
                  {...field}
                  data-testid="input-task-title"
                  className="h-12"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="priority"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Prioridade</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="select-priority">
                    <SelectValue placeholder="Selecione a prioridade" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="high" data-testid="option-priority-high">
                    Alta
                  </SelectItem>
                  <SelectItem value="medium" data-testid="option-priority-medium">
                    Média
                  </SelectItem>
                  <SelectItem value="low" data-testid="option-priority-low">
                    Baixa
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-2">
          <Button type="submit" className="flex-1" data-testid="button-submit-task">
            {submitLabel}
          </Button>
          {onCancel && (
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              data-testid="button-cancel"
            >
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </Form>
  );
}
