import Header from "../Header";

export default function HeaderExample() {
  return (
    <Header
      onAddTask={(data) => console.log("Add task:", data)}
      activeTaskCount={7}
    />
  );
}
