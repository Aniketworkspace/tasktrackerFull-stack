import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function TaskItem({ task }) {
  const toggleStatus = async () => {
    await updateDoc(doc(db, "tasks", task.id), {
      completed: !task.completed,
    });
  };

  const deleteTask = async () => {
    await deleteDoc(doc(db, "tasks", task.id));
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={toggleStatus}
      />
      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.title}
      </span>
      <button onClick={deleteTask}>Delete</button>
    </li>
  );
}
