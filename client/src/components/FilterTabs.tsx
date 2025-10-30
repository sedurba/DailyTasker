import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type FilterType = "all" | "active" | "completed";

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts?: {
    all: number;
    active: number;
    completed: number;
  };
}

export default function FilterTabs({ activeFilter, onFilterChange, counts }: FilterTabsProps) {
  return (
    <Tabs value={activeFilter} onValueChange={(value) => onFilterChange(value as FilterType)}>
      <TabsList className="w-full" data-testid="tabs-filter">
        <TabsTrigger value="all" className="flex-1" data-testid="tab-all">
          Todas {counts && `(${counts.all})`}
        </TabsTrigger>
        <TabsTrigger value="active" className="flex-1" data-testid="tab-active">
          Ativas {counts && `(${counts.active})`}
        </TabsTrigger>
        <TabsTrigger value="completed" className="flex-1" data-testid="tab-completed">
          Concluídas {counts && `(${counts.completed})`}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
