import StatsCard from "../StatsCard";
import { CheckCircle2 } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard
        title="Total de Tarefas"
        value={12}
        icon={CheckCircle2}
      />
      <StatsCard
        title="Concluídas Hoje"
        value={5}
        icon={CheckCircle2}
        description="+2 desde ontem"
      />
    </div>
  );
}
