import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <div style={{ maxWidth: "500px", margin: "40px auto" }}>
      <h2>Task Tracker</h2>
      <TaskForm />
      <TaskList />
    </div>
  );
}
