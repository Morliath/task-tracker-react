import { useState, type SubmitEvent } from "react";
import { Button } from "./Button";
import { useTask } from "../context/TaskProvider";

export function TaskForm() {
  const [name, setName] = useState("");
  const { addTask } = useTask();

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if(name.trim()==="") return;
    addTask(name);
    setName("");
  }

  return <form className="flex gap-2" onSubmit={handleSubmit}>
    <input
      value={name}
      onChange={e => setName(e.target.value)}
      className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      placeholder="New task..."
    />
    <Button disabled={name.trim()===""}
      className="rounded-lg px-4 py-2 font-medium">Add Habit</Button>
  </form>
}