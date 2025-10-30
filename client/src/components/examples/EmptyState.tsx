import EmptyState from "../EmptyState";

export default function EmptyStateExample() {
  return <EmptyState onAddTask={() => console.log("Add task clicked")} />;
}
