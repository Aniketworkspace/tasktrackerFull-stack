import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return;

    await addDoc(collection(db, "tasks"), {
      title,
      completed: false,
      createdAt: Timestamp.now(),
    });

    setTitle("");
    setMessage("Task added successfully!");

    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <form onSubmit={addTask}>
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit">Add</button>
      {message && <p>{message}</p>}
    </form>
  );
}
