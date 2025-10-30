import { useState } from "react";
import FilterTabs, { type FilterType } from "../FilterTabs";

export default function FilterTabsExample() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  return (
    <FilterTabs
      activeFilter={activeFilter}
      onFilterChange={setActiveFilter}
      counts={{ all: 12, active: 7, completed: 5 }}
    />
  );
}
