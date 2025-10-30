import TaskForm from "../TaskForm";

export default function TaskFormExample() {
  return (
    <div className="max-w-md">
      <TaskForm
        onSubmit={(data) => console.log("Task submitted:", data)}
        onCancel={() => console.log("Cancelled")}
      />
    </div>
  );
}
